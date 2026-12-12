import csv, json, os, sys, re, hashlib, base64, secrets, shutil
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
members_csv, content_json, site = sys.argv[1], sys.argv[2], sys.argv[3]
ITER = 150000
def norm(uid, pw): return re.sub(r"\D", "", uid) + "|" + pw.strip()
salt = secrets.token_hex(16)
K = AESGCM.generate_key(256)
data = json.load(open(content_json, encoding="utf-8"))
base = os.path.dirname(os.path.abspath(content_json))
vault = os.path.join(site, "assets", "vault")
shutil.rmtree(vault, ignore_errors=True); os.makedirs(vault)
nfiles = 0
def seal_one(src):
    global nfiles
    path = os.path.join(base, src)
    raw = open(path, "rb").read()
    iv = secrets.token_bytes(12)
    name = secrets.token_hex(10) + ".bin"
    open(os.path.join(vault, name), "wb").write(iv + AESGCM(K).encrypt(iv, raw, None))
    nfiles += 1
    return {"vault": "assets/vault/" + name, "name": os.path.basename(src), "size": len(raw)}
def seal(item):
    src = item.pop("src", "")
    if src: item.update(seal_one(src))
    srcs = item.pop("files", [])
    if srcs: item["files"] = [seal_one(x) for x in srcs]
for key in ("massage", "materials", "sepa", "jobs"):
    for it in data.get(key, []): seal(it)
iv = secrets.token_bytes(12)
payload = base64.b64encode(iv + AESGCM(K).encrypt(iv, json.dumps(data, ensure_ascii=False).encode(), None)).decode()
members = {}
with open(members_csv, encoding="utf-8-sig") as f:
    for row in csv.DictReader(f):
        cred = norm(row["아이디"], row["비밀번호"])
        lookup = hashlib.sha256(("shl-lookup|" + cred).encode()).hexdigest()[:24]
        kek = hashlib.pbkdf2_hmac("sha256", cred.encode(), (salt + lookup).encode(), ITER, 32)
        iv2 = secrets.token_bytes(12)
        members[lookup] = base64.b64encode(iv2 + AESGCM(kek).encrypt(iv2, K, None)).decode()
open(os.path.join(site, "assets", "secure.js"), "w").write("window.SHL_SECURE = " + json.dumps({"salt": salt, "iter": ITER, "members": members, "payload": payload}) + ";\n")
print(f"members={len(members)} muscles={len(data['massage'])} materials={len(data['materials'])} sepa={len(data['sepa'])} jobs={len(data['jobs'])} sealed_files={nfiles}")
