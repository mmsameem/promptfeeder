import os
import sys
import webbrowser
import http.server
import socketserver
import threading
import time

root_dist = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dist')
sub_dist = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'prompt-feeder-app', 'dist')
DIST_DIR = root_dist if os.path.exists(root_dist) else sub_dist

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIST_DIR, **kwargs)

    def end_headers(self):
        # Enable caching and CORS
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()

def run_server():
    port = 5173
    # Find open port
    for p in range(5173, 5200):
        try:
            httpd = socketserver.TCPServer(("", p), Handler)
            port = p
            break
        except OSError:
            continue

    url = f"http://localhost:{port}"
    print(f"\n=======================================================")
    print(f"  PromptFeeder Web App is running!")
    print(f"  URL: {url}")
    print(f"  Press Ctrl+C in this terminal to stop the server.")
    print(f"=======================================================\n")

    # Open browser in a separate thread
    def open_browser():
        time.sleep(0.8)
        webbrowser.open(url)

    threading.Thread(target=open_browser, daemon=True).start()

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server...")
        httpd.server_close()

if __name__ == "__main__":
    if not os.path.exists(DIST_DIR):
        print(f"Error: {DIST_DIR} not found. Please build the app first.")
        sys.exit(1)
    run_server()
