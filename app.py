from flask import Flask, Response, jsonify, render_template, request, url_for
# app.py
import json
import os
import re
import uuid
from flask import Flask, jsonify, render_template, request, url_for
from werkzeug.utils import secure_filename
import data

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024  # 10 MB max upload

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "webp", "gif"}
UPLOAD_DIR = os.path.join(app.root_path, data.PHOTO_MANAGER_CONFIG["upload_folder"])
META_FILE = os.path.join(app.root_path, data.PHOTO_MANAGER_CONFIG["metadata_file"])

os.makedirs(UPLOAD_DIR, exist_ok=True)


def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


def load_profile_photos():
    if os.path.exists(META_FILE):
        try:
            with open(META_FILE, "r", encoding="utf-8") as f:
                saved = json.load(f)
                if isinstance(saved, list) and saved:
                    return saved
        except (json.JSONDecodeError, OSError):
            pass
    return data.ABOUT_DATA["default_photos"]


def save_profile_photos(photos):
    with open(META_FILE, "w", encoding="utf-8") as f:
        json.dump(photos, f, indent=2)


@app.route("/")
def index():
    about_context = dict(data.ABOUT_DATA)
    about_context["photos"] = load_profile_photos()

    return render_template(
        "index.html",
        site=data.SITE_CONFIG,
        hero=data.HERO_DATA,
        about=about_context,
        photo_manager=data.PHOTO_MANAGER_CONFIG,
        skills=data.SKILLS_DATA,
        projects=data.PROJECTS_DATA,
        services=data.SERVICES_DATA,
        process=data.PROCESS_DATA,
        contact=data.CONTACT_DATA,
        footer=data.FOOTER_DATA,
    )


@app.route("/api/profile-photos", methods=["POST"])
def upload_profile_photos():
    if not data.PHOTO_MANAGER_CONFIG.get("enabled", False):
        return jsonify({"ok": False, "error": "Photo manager is disabled."}), 403

    files = request.files.getlist("photos")
    caption = (request.form.get("caption") or "").strip()

    if not files or all(f.filename == "" for f in files):
        return jsonify({"ok": False, "error": "Please select at least one image."}), 400

    current = load_profile_photos()
    # Replace default placeholder-only list once the user uploads their first real photo
    if all(item.get("id", "").startswith("default-") and not item.get("src") for item in current):
        current = []

    added = []
    for file in files:
        if not file or not file.filename or not allowed_file(file.filename):
            continue

        ext = file.filename.rsplit(".", 1)[1].lower()
        safe_base = secure_filename(file.filename.rsplit(".", 1)[0]) or "photo"
        unique_name = f"{safe_base}-{uuid.uuid4().hex[:8]}.{ext}"
        file.save(os.path.join(UPLOAD_DIR, unique_name))

        rel_path = f"uploads/profile/{unique_name}"
        photo_entry = {
            "id": uuid.uuid4().hex[:10],
            "src": rel_path,
            "url": url_for("static", filename=rel_path),
            "caption": caption or safe_base.replace("-", " ").replace("_", " ").title(),
            "tag": "Custom Photo",
        }
        current.insert(0, photo_entry)
        added.append(photo_entry)

    if not added:
        return jsonify({"ok": False, "error": "Only PNG, JPG, WEBP, or GIF images are allowed."}), 400

    save_profile_photos(current)
    return jsonify({"ok": True, "added": added, "photos": current}), 201


@app.route("/api/profile-photos/<photo_id>", methods=["DELETE"])
def delete_profile_photo(photo_id):
    if not data.PHOTO_MANAGER_CONFIG.get("enabled", False):
        return jsonify({"ok": False, "error": "Photo manager is disabled."}), 403

    current = load_profile_photos()
    updated = []
    for item in current:
        if item.get("id") == photo_id:
            src = item.get("src", "")
            if src.startswith("uploads/profile/"):
                file_path = os.path.join(app.root_path, "static", src)
                if os.path.exists(file_path):
                    os.remove(file_path)
        else:
            updated.append(item)

    if not updated:
        updated = data.ABOUT_DATA["default_photos"]

    save_profile_photos(updated)
    return jsonify({"ok": True, "photos": updated}), 200


@app.route("/api/contact", methods=["POST"])
def handle_contact():
    payload = request.get_json(silent=True) or request.form
    name = (payload.get("name") or "").strip()
    email = (payload.get("email") or "").strip()
    project_type = (payload.get("project_type") or "").strip()
    message = (payload.get("message") or "").strip()

    if not name or not email or not message:
        return jsonify({"ok": False, "error": "Please fill in your name, email, and message."}), 400

    if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email):
        return jsonify({"ok": False, "error": "Please enter a valid email address."}), 400

    print(f"[INQUIRY] From: {name} <{email}> | Type: {project_type}\nMessage: {message}\n")
    return jsonify({
        "ok": True,
        "message": f"Asante, {name}! Your message has been received. I'll get back to you shortly.",
    }), 200
def get_base_url():
    base = request.url_root.rstrip("/")
    # Ensures https:// is used on Render behind its proxy
    if request.headers.get("X-Forwarded-Proto") == "https" and base.startswith("http://"):
        base = "https://" + base[len("http://"):]
    return base


@app.route("/sitemap.xml")
def sitemap():
    base_url = get_base_url()
    xml = f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>{base_url}/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>"""
    return Response(xml, mimetype="application/xml")


@app.route("/robots.txt")
def robots():
    base_url = get_base_url()
    txt = f"User-agent: *\nAllow: /\nSitemap: {base_url}/sitemap.xml\n"
    return Response(txt, mimetype="text/plain")

if __name__ == "__main__":
    app.run(debug=True)