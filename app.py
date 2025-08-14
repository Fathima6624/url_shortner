from flask import Flask, request, redirect, render_template_string
import random, string

app = Flask(__name__)
url_mapping = {}  # in-memory store: short_code -> long_url



def gen_code(n=6):
    return ''.join(random.choices(string.ascii_letters + string.digits, k=n))

@app.route("/", methods=["GET", "POST"])
def index():
    short_url = None
    if request.method == "POST":
        long_url = request.form.get("long_url", "").strip()
        if not long_url:
            return render_template_string(HTML, short_url=None)
        code = gen_code()
        url_mapping[code] = long_url
        short_url = request.host_url.rstrip("/") + "/" + code
    return render_template_string(HTML, short_url=short_url)

@app.route("/<code>")
def go(code):
    long_url = url_mapping.get(code)
    if long_url:
        return redirect(long_url, code=302)
    return "Invalid short URL", 404

if __name__ == "__main__":
    app.run(debug=True)
