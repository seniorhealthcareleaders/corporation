/* 회원 로그인: 아이디(휴대폰 번호)와 비밀번호가 등록된 값과 맞아야 영상 목록이 풀립니다. */
(() => {
  const X = window.SHL_SECURE, C = window.crypto && crypto.subtle;
  const enc = new TextEncoder(), dec = new TextDecoder();
  const KEY = "shl-member";
  const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b)));
  const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
  const norm = (id, pw) => String(id).replace(/\D/g, "") + "|" + String(pw).trim();
  const store = {
    get() { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} },
    del() { try { localStorage.removeItem(KEY); } catch (e) {} },
  };

  async function open(rawK) {
    const k = await C.importKey("raw", rawK, "AES-GCM", false, ["decrypt"]);
    A.key = k;
    const p = unb64(X.payload);
    const pt = await C.decrypt({ name: "AES-GCM", iv: p.slice(0, 12) }, k, p.slice(12));
    return JSON.parse(dec.decode(pt));
  }

  const A = {
    member: null,
    key: null,
    data: { massage: [], materials: [], sepa: [], jobs: [] },
    async fetchFile(item) {
      const r = await fetch(item.vault);
      if (!r.ok) throw new Error("file");
      const b = new Uint8Array(await r.arrayBuffer());
      const pt = await C.decrypt({ name: "AES-GCM", iv: b.slice(0, 12) }, A.key, b.slice(12));
      return new Blob([pt]);
    },
    async login(id, pw) {
      if (!X || !C) return false;
      const cred = norm(id, pw);
      const lookup = hex(await C.digest("SHA-256", enc.encode("shl-lookup|" + cred))).slice(0, 24);
      const w = X.members[lookup];
      if (!w) return false;
      try {
        const base = await C.importKey("raw", enc.encode(cred), "PBKDF2", false, ["deriveKey"]);
        const kek = await C.deriveKey({ name: "PBKDF2", salt: enc.encode(X.salt + lookup), iterations: X.iter, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
        const wb = unb64(w);
        const rawK = await C.decrypt({ name: "AES-GCM", iv: wb.slice(0, 12) }, kek, wb.slice(12));
        A.data = await open(rawK);
        const d = String(id).replace(/\D/g, ""); A.member = { name: d.slice(0, 3) + "-****-" + d.slice(-4) };
        store.set({ k: b64(rawK), name: A.member.name, salt: X.salt });
        return true;
      } catch (e) { return false; }
    },
    logout() { store.del(); A.member = null; A.key = null; A.data = { massage: [], materials: [], sepa: [], jobs: [] }; },
  };
  A.ready = (async () => {
    const s = store.get();
    if (!s || !X || !C || s.salt !== X.salt) { if (s) store.del(); return; }
    try { A.data = await open(unb64(s.k)); A.member = { name: s.name }; } catch (e) { store.del(); }
  })();
  window.SHL_AUTH = A;
})();
