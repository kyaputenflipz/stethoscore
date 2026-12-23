"""Testes rápidos sem ligação ao MIM@UF (correm no GitHub antes de compilar)."""
import json
import os
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stethoscore"))
os.environ["STETHOSCORE_DATA"] = tempfile.mkdtemp()
os.environ["STETHOSCORE_PREFS"] = tempfile.mkdtemp()

import gemini   # noqa: E402
import portal   # noqa: E402
import updater  # noqa: E402
import app      # noqa: E402


def test_parse_rows():
    page = ('<table><tr><TD>BI</TD><TD>2020.435.01 FX</TD><TD>Vacina gripe</TD><TD>10400</TD>'
            '<TD>11,00</TD><TD>648</TD><TD>1,698</TD></tr>'
            '<tr><TD>BI</TD><TD>2013.275.01 FL</TD><TD>Metformina</TD><TD>18300</TD>'
            '<TD>3,00</TD><TD>3</TD><TD>100,000</TD></tr></table>')
    rows = {}
    portal.parse_rows(page, rows)
    assert rows["2020.435.01 FX"]["valor"] == 1.698
    assert rows["2020.435.01 FX"]["den"] == 648
    assert rows["2013.275.01 FL"]["valor"] == 100.0


def test_months_back():
    assert list(portal._months_back("2026-02", 3)) == ["2026-02", "2026-01", "2025-12"]


def test_compare_runs():
    a = {"doctors": [{"raw_name": "X", "rows": {"c1": {"num": 1, "den": 2, "valor": 50.0}}}]}
    b = {"doctors": [{"raw_name": "X", "rows": {"c1": {"num": 1, "den": 2, "valor": 50.0}}}]}
    assert portal.compare_runs(a, b) == 0
    b["doctors"][0]["rows"]["c1"]["valor"] = 51.0
    b["doctors"][0]["rows"]["c2"] = {"num": 0, "den": 0, "valor": None}
    assert portal.compare_runs(a, b) == 2


def test_versions():
    assert updater.parse_version("v1.10.0") > updater.parse_version("1.9.3")
    assert updater.parse_version("1.1") == (1, 1, 0)


def test_default_indicators():
    with open(os.path.join(HERE, "..", "stethoscore", "default_indicators.json"), encoding="utf-8") as f:
        ind = json.load(f)
    assert len(ind) == 43
    assert abs(sum(i["peso"] for i in ind) - 100) < 1e-6
    codes = {i["codigo"]: i for i in ind}
    assert "2020.435.01 FX" in codes and not codes["2020.435.01 FX"]["manual"]
    assert not codes["2013.275.01 FL"]["manual"]


def test_gemini_errors():
    bad = json.dumps({"error": {"code": 400, "status": "INVALID_ARGUMENT", "message": "API key not valid.",
                                "details": [{"reason": "API_KEY_INVALID"}]}})
    assert gemini._explain(400, bad).key == "ai_bad_key"
    assert gemini._explain(429, '{"error": {"message": "quota"}}').key == "ai_quota"
    assert gemini._explain(403, "<html>Bloqueado</html>").key == "ai_blocked"
    assert gemini._explain(503, '{"error": {"message": "overloaded"}}').key == "ai_down"


def test_gemini_stream():
    sse = [b'data: {"candidates":[{"content":{"parts":[{"text":"pensar","thought":true}]}}]}\n', b"\n",
           b'data: {"candidates":[{"content":{"parts":[{"text":"Ol\xc3\xa1"}]}}]}\n', b"\n",
           b'data: {"candidates":[{"content":{"parts":[{"text":"!"}]},"finishReason":"STOP"}]}\n']
    assert "".join(gemini._parts(sse)) == "Olá!"
    assert [c["role"] for c in gemini.valid_contents([{"role": "model", "text": "x"}, {"role": "user", "text": "a"},
                                                      {"role": "model", "text": "b"}, {"role": "user", "text": "c"}])] == ["user", "model", "user"]


def test_messages_have_both_languages():
    import messages
    assert set(messages.MSG["pt"]) == set(messages.MSG["en"])


def test_migrate_config():
    cfg = {"config_version": 1, "incentives": {"medicos": 1}, "indicators": [
        {"codigo": "2020.435.01 FL", "manual": True}, {"codigo": "2013.275.01 FL", "manual": True},
        {"codigo": "2017.365.01 FL", "manual": True}]}
    assert app.migrate_config(cfg)
    ind = cfg["rules"]["2026"]["indicators"]
    assert ind[0] == {"codigo": "2020.435.01 FX", "manual": False}
    assert ind[1]["manual"] is False
    assert ind[2]["manual"] is True
    assert cfg["rules"]["2026"]["incentives"] == {"medicos": 1}
    assert "indicators" not in cfg
    assert not app.migrate_config(cfg)


def test_shared_and_personal():
    """Definições da 1.2.1 (tudo num ficheiro partilhado) → regras de 2026 + preferências pessoais."""
    old = {"config_version": 2, "indicators": app.default_indicators(), "incentives": {"medicos": 3000, "enfermeiros": 1, "administrativos": 1},
           "theme": "dark", "lang": "en", "pdf_dir": "/pasta/de/outra/pessoa", "saved_user": "usf",
           "saved_pass": app.protect("segredo"), "admin_salt": "s", "admin_hash": "h", "name_overrides": {"JOAO": "João"}}
    old["indicators"][0]["peso"] = 9
    with open(app.CONFIG_FILE, "w", encoding="utf-8") as f:
        json.dump(old, f)
    app._prefs.clear()
    prefs = app.load_prefs()
    cfg = app.load_config()
    assert cfg["rules"]["2026"]["indicators"][0]["peso"] == 9
    assert cfg["rules"]["2026"]["incentives"]["medicos"] == 3000
    assert cfg["admin_hash"] == "h" and cfg["name_overrides"] == {"JOAO": "João"}
    assert prefs["theme"] == "dark" and prefs["lang"] == "en" and prefs["saved_user"] == "usf"
    assert app.unprotect(prefs["saved_pass"]) == "segredo"
    assert prefs["pdf_dir"] != "/pasta/de/outra/pessoa"
    with open(app.CONFIG_FILE, encoding="utf-8") as f:
        assert "saved_pass" not in json.load(f)          # a password saiu da pasta partilhada
    app.save_prefs(theme="light")
    with open(app.CONFIG_FILE, encoding="utf-8") as f:
        assert json.load(f)["theme"] == "dark"           # mudar o tema não toca no ficheiro comum
    app._prefs.clear()
    assert app.load_prefs()["theme"] == "light"
    assert os.path.exists(os.path.join(app.DATA, "config-antes-da-1.3.json"))
    app.save_prefs(lang="pt")


def test_valid_rules():
    ok = {"2027": {"indicators": [], "incentives": {}, "lixo": 1}}
    assert app.valid_rules(ok) == {"2027": {"indicators": [], "incentives": {}}}
    for bad in ({}, {"27": ok["2027"]}, {"2027": {"indicators": 1, "incentives": {}}}):
        try:
            app.valid_rules(bad)
        except ValueError:
            continue
        raise AssertionError(bad)


def test_history():
    row = {"valor": 1.0, "nome": "n", "num": 1, "den": 2}
    app.save_run({"period": "2026-08", "doctors": [{"raw_name": "A", "rows": {"c1": row, "c2": row}}]})
    h = app.load_history({"c1"})
    assert h == [{"period": "2026-08", "manual": {}, "doctors": [{"raw_name": "A", "rows": {"c1": {"valor": 1.0, "nome": "n", "num": 1, "den": 2}}}]}]
    assert app.load_history({"c1"})[0] is h[0]           # segunda leitura vem da memória


def test_gemini_key_is_private():
    key = "AQ.chave-de-teste_0123456789"
    assert gemini.clean_key(f'  "{key}"\n') == key
    assert gemini.clean_key("isto não é uma chave") == ""
    app.save_prefs(ai_key=app.protect(key), ai_mode="api")
    with open(app.PREFS_FILE, encoding="utf-8") as f:
        assert key not in f.read()
    assert app.public_ai() == {"mode": "api", "has_key": True, "kind": "smart", "promo": True}
    assert key not in json.dumps(app.public_config(app.load_config()))
    app.save_prefs(ai_key="")
    assert app.public_ai()["mode"] == ""


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
            print("ok", name)
