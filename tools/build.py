"""Build demo.js (repo root) from src/demo.src.js + src/tw.css.  Import shops: build.py import <builder2 json>..."""
import json, sys, pathlib, importlib.util
R = pathlib.Path(__file__).resolve().parent.parent
def scope_css(css, root="#myle-demo"):
    import re
    out, i = [], 0
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    while i < len(css):
        j = css.find("{", i)
        if j < 0: break
        sel = css[i:j].strip()
        if sel.startswith("@media") or sel.startswith("@supports"):
            depth, k = 1, j + 1
            while depth:
                depth += {"{": 1, "}": -1}.get(css[k], 0); k += 1
            out.append(sel + "{" + scope_css(css[j + 1:k - 1], root) + "}"); i = k; continue
        k = css.find("}", j)
        sels = [root if s.strip() == "ROOT" else f"{root} {s.strip()}" for s in sel.split(",")]
        out.append(",".join(sels) + "{" + css[j + 1:k].strip() + "}")
        i = k + 1
    return "".join(out)
def build():
    css = scope_css((R / "src/tw.css").read_text())
    js = (R / "src/demo.src.js").read_text().replace("__CSS__", json.dumps(css)).replace("__TYPES__", json.dumps({f.stem: json.load(open(f)) for f in sorted((R / "types").glob("*.json"))}, ensure_ascii=False))
    (R / "demo.js").write_text(js); print("demo.js", len(js))
def imp(paths, typ="rv-repair"):
    t = json.load(open(R / f"types/{typ}.json"))
    for p in paths:
        s = json.load(open(p))
        s = {k: v for k, v in s.items() if not (k in t and t[k] == v)}
        s = {"type": typ, **s}
        (R / f"shops/{s['slug']}.json").write_text(json.dumps(s, indent=1, ensure_ascii=False)); print("shop", s["slug"])
if __name__ == "__main__":
    if sys.argv[1:2] == ["import"]: imp(sys.argv[2:])
    else: build()
