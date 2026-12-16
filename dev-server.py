#!/usr/bin/env python3
"""Local-only development preview. Never run this server as a production server."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlsplit, parse_qs
import argparse, errno, webbrowser

ROOT = Path(__file__).resolve().parent
MARKER = b'<script src="privacy-consent.js"></script>'
INJECTION = b'<script>window.__QL_COOKIE_PREVIEW__ = true;</script>'

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()
    def do_GET(self):
        self.serve(False)
    def do_HEAD(self):
        self.serve(True)
    def serve(self, head):
        parsed = urlsplit(self.path)
        host = self.headers.get("Host", "").split(":")[0].lower()
        if host not in ("localhost", "127.0.0.1"):
            self.send_error(403, "Local preview only")
            return
        if parsed.path in ("/", "/index.html") and parse_qs(parsed.query).get("cookie-preview") == ["1"]:
            html = (ROOT / "index.html").read_bytes()
            if html.count(MARKER) != 1:
                self.send_error(500, "Preview injection marker missing")
                return
            html = html.replace(MARKER, INJECTION + b"\n" + MARKER)
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(html)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            if not head:
                self.wfile.write(html)
            return
        if head:
            super().do_HEAD()
        else:
            super().do_GET()

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=8765)
    parser.add_argument("--no-open", action="store_true")
    args = parser.parse_args()
    for port in range(args.port, args.port + 21):
        try:
            server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
            break
        except OSError as e:
            if e.errno != errno.EADDRINUSE:
                raise
    else:
        raise SystemExit("No free port. Close another local server and try again.")
    root = f"http://localhost:{port}/"
    preview = root + "?cookie-preview=1"
    print("QLITY V4 — Privacy QA", flush=True)
    print("Regular preview: " + root, flush=True)
    print("Cookie QA preview: " + preview, flush=True)
    print("Reset/initial banner: " + preview + "&reset=1", flush=True)
    print("Keep this terminal open. Control-C stops the server.", flush=True)
    if not args.no_open:
        webbrowser.open(preview)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nQLITY stopped.")
    finally:
        server.server_close()

if __name__ == "__main__":
    main()
