"""Ligação opcional ao Google Gemini (só com a chave de cada pessoa).

A chave fica nas preferências pessoais, cifrada para a conta do Windows, e segue apenas
para o Google, no cabeçalho do pedido. O texto enviado é preparado na interface (web/ai.js),
que troca os nomes dos médicos por "Médico A", "Médico B", etc.
"""
from __future__ import annotations

import json
import os
import re
import urllib.error
import urllib.parse
import urllib.request

API = os.environ.get("STETHOSCORE_GEMINI_API", "https://generativelanguage.googleapis.com/v1beta")   # alterável só para testes
MODELS = {"smart": "gemini-3.8-flash", "light": "gemini-3.5-flash-lite"}
MAX_CHARS = 400_000


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    """A API do Google não redireciona; se acontecer é a rede a bloquear, e a chave não pode seguir para lá."""

    def redirect_request(self, *a, **k):
        return None


_opener = urllib.request.build_opener(_NoRedirect)


class GeminiError(Exception):
    """key = mensagem a mostrar (messages.py); detail = texto técnico para o registo."""

    def __init__(self, key, detail=""):
        super().__init__(key)
        self.key, self.detail = key, detail


def clean_key(text):
    """Aceita a chave colada com espaços, aspas ou mudanças de linha à volta."""
    key = re.sub(r"[\s\"'“”‘’]+", "", str(text or ""))
    return key if re.fullmatch(r"[A-Za-z0-9._\-]{20,400}", key) else ""


def _explain(code, body):
    try:
        err = json.loads(body).get("error") or {}
    except (ValueError, AttributeError):
        # não é uma resposta do Google: costuma ser a página de bloqueio da rede
        return GeminiError("ai_blocked" if code in (401, 403, 407, 451) or code < 400 else "ai_down", f"{code} sem JSON")
    msg, status = str(err.get("message", "")), str(err.get("status", ""))
    detail = f"{code} {status}: {msg}"[:400]
    low = (json.dumps(err) + msg).lower()
    if "api_key_invalid" in low or "api key not valid" in low or "api key expired" in low or code == 401:
        return GeminiError("ai_bad_key", detail)
    if code == 403:
        return GeminiError("ai_denied", detail)
    if code == 404:
        return GeminiError("ai_no_model", detail)
    if code == 402 or "billing" in low or "credit" in low or "prepay" in low:
        return GeminiError("ai_billing", detail)
    if code == 429:
        return GeminiError("ai_quota", detail)
    if code >= 500:
        return GeminiError("ai_down", detail)
    return GeminiError("ai_error", detail)


def _open(path, key, payload=None, timeout=90):
    req = urllib.request.Request(f"{API}/{path}", data=None if payload is None else json.dumps(payload).encode("utf-8"),
                                 headers={"x-goog-api-key": key, "Content-Type": "application/json"})
    try:
        return _opener.open(req, timeout=timeout)
    except urllib.error.HTTPError as e:
        raise _explain(e.code, e.read(20_000).decode("utf-8", "replace")) from None
    except (urllib.error.URLError, OSError) as e:
        raise GeminiError("ai_no_network", str(e)) from None


def pick_model(key, kind):
    """Modelo Flash mais recente que esta chave pode usar (para quando o Google retira o atual)."""
    with _open("models?pageSize=1000", key, timeout=20) as r:
        try:
            models = json.loads(r.read().decode("utf-8")).get("models", [])
        except ValueError:
            raise GeminiError("ai_blocked", "lista de modelos sem JSON") from None
    best = None
    for m in models:
        found = re.fullmatch(r"models/(gemini-(\d+)(?:\.(\d+))?-flash(-lite)?)", m.get("name", ""))
        if not found or "generateContent" not in m.get("supportedGenerationMethods", ["generateContent"]):
            continue
        rank = (bool(found[4]) == (kind == "light"), int(found[2]), int(found[3] or 0))
        if best is None or rank > best[0]:
            best = (rank, found[1])
    if not best:
        raise GeminiError("ai_no_model", "sem modelos Flash")
    return best[1]


def _parts(resp):
    """Pedaços de texto de uma resposta em streaming (SSE)."""
    finish, got, seen = "", False, False
    for raw in resp:
        line = raw.decode("utf-8", "replace").strip()
        if not line.startswith("data:"):
            continue
        try:
            d = json.loads(line[5:])
        except ValueError:
            continue
        seen = True
        if d.get("error"):
            raise _explain(int(d["error"].get("code") or 500), json.dumps(d))
        if (d.get("promptFeedback") or {}).get("blockReason"):
            raise GeminiError("ai_refused", d["promptFeedback"]["blockReason"])
        for c in (d.get("candidates") or [])[:1]:
            finish = c.get("finishReason") or finish
            for p in (c.get("content") or {}).get("parts") or []:
                if p.get("text") and not p.get("thought"):
                    got = True
                    yield p["text"]
    if not seen:
        raise GeminiError("ai_blocked", "resposta sem dados do Gemini")
    if not got:
        raise GeminiError("ai_refused" if finish in ("SAFETY", "PROHIBITED_CONTENT", "BLOCKLIST", "RECITATION") else "ai_empty", finish)
    if finish == "MAX_TOKENS":
        raise GeminiError("ai_cut", finish)


def stream(key, kind, system, contents, max_tokens=8192):
    """Gera a resposta aos pedaços. Se o modelo já não existir, usa o Flash mais recente."""
    payload = {"contents": contents, "generationConfig": {"maxOutputTokens": max_tokens, "thinkingConfig": {"thinkingLevel": "low"}}}
    if system:
        payload["systemInstruction"] = {"parts": [{"text": system}]}
    if len(json.dumps(payload, ensure_ascii=False)) > MAX_CHARS:
        raise GeminiError("ai_long")
    model = MODELS.get(kind, MODELS["smart"])
    for _ in range(3):
        try:
            resp = _open(f"models/{model}:streamGenerateContent?alt=sse", key, payload)
            break
        except GeminiError as e:
            if e.key == "ai_no_model":
                newer = pick_model(key, kind)
                if newer == model:
                    raise
                model = newer
            elif e.key == "ai_error" and "think" in e.detail.lower() and "thinkingConfig" in payload["generationConfig"]:
                del payload["generationConfig"]["thinkingConfig"]
            else:
                raise
    else:
        raise GeminiError("ai_error", "sem modelo compatível")
    try:
        with resp:
            yield from _parts(resp)
    except OSError as e:
        raise GeminiError("ai_no_network", str(e)) from None


def test(key, kind):
    """Faz uma pergunta mínima: confirma a chave, a rede e o modelo."""
    try:
        for _ in stream(key, kind, "", [{"role": "user", "parts": [{"text": "Responde só: OK"}]}], max_tokens=256):
            return True
    except GeminiError as e:
        if e.key in ("ai_cut", "ai_empty"):     # respondeu: a ligação funciona
            return True
        raise
    return True


def valid_contents(items):
    """Conversa vinda da interface: só texto, a começar e a acabar na pessoa."""
    out = []
    for m in (items or [])[-40:]:
        text = str(m.get("text") or "").strip()
        role = "model" if m.get("role") == "model" else "user"
        if text and (out or role == "user"):
            out.append({"role": role, "parts": [{"text": text}]})
    return out if out and out[-1]["role"] == "user" else []
