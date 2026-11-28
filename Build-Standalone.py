"""Build the single-file RackLab viewer with Python 3 and local assets."""

import argparse
from base64 import b64encode
import json
from pathlib import Path
import re


ROOT = Path(__file__).resolve().parent


def read_asset(name):
    return (ROOT / name).read_text(encoding="utf-8")


def data_url(mime, source):
    return f"data:{mime};base64," + b64encode(source.encode("utf-8")).decode("ascii")


def replace_once(text, pattern, replacement):
    result, count = re.subn(pattern, lambda _: replacement, text)
    if count != 1:
        raise ValueError(f"Expected one match for {pattern!r}, found {count}")
    return result


def inline(tag, body, attributes=""):
    if re.search(rf"</{tag}\b", body, re.IGNORECASE):
        raise ValueError(f"Asset contains a literal closing {tag} tag")
    return f"<{tag}{attributes}>\n{body}\n</{tag}>"


def build_viewer():
    page = read_asset("index.html")
    revision = re.search(r'src="src/main\.js\?v=([a-z0-9-]+)"', page).group(1)
    vendor = "assets/vendor/three/"
    modules = {
        "three": vendor + "build/three.module.min.js",
        "three-controls": vendor + "examples/jsm/controls/OrbitControls.js",
        "three-exporter": vendor + "examples/jsm/exporters/GLTFExporter.js",
    }
    source = read_asset("src/main.js")
    for module, path in modules.items():
        source = replace_once(source, re.escape(f"'../{path}'"), repr(module))
    modules["racklab-device-marks"] = "src/device-wordmarks.js"
    source = replace_once(source, re.escape("'./device-wordmarks.js'"), "'racklab-device-marks'")
    imports = json.dumps({"imports": {
        name: data_url("text/javascript", read_asset(path)) for name, path in modules.items()
    }}, separators=(",", ":"))
    icon = data_url("image/svg+xml", read_asset("assets/racklab-favicon.svg"))
    page = replace_once(page, r'href="assets/racklab-favicon\.svg"', f'href="{icon}"')
    page = replace_once(page, r'<link rel="stylesheet" href="src/style\.css\?v=[^"]+">',
                        inline("style", read_asset("src/style.css")))
    page = replace_once(page, r'<script type="importmap">[^<]+</script>',
                        inline("script", imports, ' type="importmap"'))
    for name, code in (("fullscreen", read_asset("src/fullscreen.js")), ("main", source)):
        page = replace_once(page, rf'<script type="module" src="src/{name}\.js\?v=[^"]+"></script>',
                            inline("script", code, ' type="module"'))
    license_notice = read_asset(vendor + "LICENSE")
    return page.replace("</head>", f'<meta name="racklab-revision" content="{revision}">\n'
                        f'<!-- Three.js license\n{license_notice}-->\n</head>')


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="Destination HTML file")
    args = parser.parse_args()
    args.output.write_text(build_viewer(), encoding="utf-8")
