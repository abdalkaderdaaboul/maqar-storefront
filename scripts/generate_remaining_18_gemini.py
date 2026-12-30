#!/usr/bin/env python3
"""
Regenerate all 18 remaining non-AI MAQAR product finish variants 100% via
Gemini Image Generation API (generativelanguage.googleapis.com) — zero color
filters, zero OpenCV masking. Builds a contact sheet for 1-by-1 validation.
"""
import base64
import json
import os
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

import cv2
import numpy as np

API_KEY = os.environ.get("GEMINI_DIRECT_KEY", "")
assert API_KEY, "GEMINI_DIRECT_KEY is not set"

BASE_DIR = "public/images"
OUT_DIR = "public/images/variants"
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs("mcp-out", exist_ok=True)

# Try highest-fidelity image editing models in priority order
MODELS = [
    "gemini-3.1-flash-image",
    "gemini-2.5-flash-image",
    "gemini-3-pro-image",
]

JOBS = [
    (
        "sculptural-lounge-scratcher-alabaster.jpg",
        "wave-scratcher.jpg",
        "Re-render ONLY the sculptural infinity-wave cat lounge scratcher in this photo crafted completely from architectural matte Alabaster off-white (#F6F4EF) bleached virgin-pulp corrugated board with smooth matte off-white outer side rims and crisp fine white corrugated flute texture across the entire curved top and inner hollow, with realistic warm daylight shading and floor shadows. Keep the travertine tile floor, woven rug, plaster wall, and camera angle 100% identical. 100% photorealistic editorial photography.",
    ),
    (
        "airtight-walnut-canister-olive.jpg",
        "walnut-canister.jpg",
        "Re-render ONLY the cylindrical stoneware pet-food canister body in this photo glazed in rich architectural Muted Olive green (#5E6B58) smooth matte speckled ceramic with realistic cylindrical light falloff. Keep the turned solid dark walnut wood lid and knob 100% untouched, keep the travertine kitchen countertop, oak cabinets, backsplash, daylight, and camera angle 100% identical. 100% photorealistic editorial photography.",
    ),
    (
        "airtight-walnut-canister-walnut.jpg",
        "walnut-canister.jpg",
        "Re-render ONLY the cylindrical stoneware pet-food canister body in this photo glazed in deep rich espresso-walnut matte ceramic (#5C4636 — warm dark chocolate brown stoneware matching the wood lid, zero pink tint) with subtle ceramic speckle and realistic cylindrical shading. Keep the turned solid dark walnut wood lid and knob 100% untouched, keep the travertine countertop, kitchen cabinets, daylight, and camera angle 100% identical. 100% photorealistic editorial photography.",
    ),
    (
        "wall-mount-nap-shelf-sand.jpg",
        "wall-nap-shelf.jpg",
        "Re-render ONLY the minimalist wall-mounted cat nap shelf and its curved vertical wall bracket in this photo finished in warm matte Travertine Sand (#D5CBB8) architectural matte lacquered wood with a matching warm sandy wool-felt top pad and natural underside shadow. Keep the beige plaster wall, floor-to-ceiling window, sheer curtain, potted ficus plant, sofa corner, and camera angle 100% identical. 100% photorealistic interior photography.",
    ),
    (
        "wall-mount-nap-shelf-walnut.jpg",
        "wall-nap-shelf.jpg",
        "Re-render ONLY the minimalist wall-mounted cat nap shelf and its curved vertical wall bracket in this photo crafted from rich dark Solid Walnut wood (#5C4636) with authentic natural dark walnut wood grain and a warm oatmeal felt top pad. Keep the beige plaster wall, floor-to-ceiling window, sheer curtain, potted ficus plant, sofa corner, and camera angle 100% identical. 100% photorealistic interior photography.",
    ),
    (
        "botanical-teaser-wand-sand.jpg",
        None,
        "Ultra-realistic minimalist editorial product photograph of a turned warm Travertine Sand matte-stained wooden cat teaser wand (#D5CBB8) leaning upright against a warm textured pale beige plaster wall in soft morning window light, with neatly wrapped warm oatmeal-sand linen cord at the top and a curved hanging sand linen cord ending in a handmade warm sandy-beige natural linen tassel, realistic crisp contact shadow cast on the plaster wall, generous calm negative space, 100% photorealistic studio photography.",
    ),
    (
        "slatted-oak-dog-crate-walnut.jpg",
        "oak-crate.jpg",
        "Re-render ONLY the slatted wooden architectural pet side-table crate (top panel, front door frame, and vertical side slats) in this photo crafted from rich dark Solid Walnut wood (#5C4636) with authentic deep chocolate-brown walnut grain. Keep the brass hinges and latch 100% untouched bright brushed brass, keep the clear acrylic door glass, interior floor cushion, ceramic vase on top, rolled sisal mats at bottom-right, curtains, wall, and camera angle 100% identical. 100% photorealistic interior photography.",
    ),
    (
        "slatted-oak-dog-crate-alabaster.jpg",
        "oak-crate.jpg",
        "Re-render ONLY the slatted wooden architectural pet side-table crate (top panel, front door frame, and vertical side slats) in this photo finished in smooth architectural matte Alabaster off-white (#F6F4EF) lacquered wood with realistic slat depth and soft shadow transitions. Keep the brushed brass hinges and latch 100% untouched gold brass, keep the clear acrylic door glass, interior floor cushion, ceramic vase on top, rolled sisal mats at bottom-right, curtains, wall, and camera angle 100% identical. 100% photorealistic interior photography.",
    ),
    (
        "slatted-oak-dog-crate-ash.jpg",
        "oak-crate.jpg",
        "Re-render ONLY the slatted wooden architectural pet side-table crate (top panel, front door frame, and vertical side slats) in this photo crafted from pale Scandinavian blonde Light Ash wood (#D4C3A8 — unmistakably light pale blonde wood grain, much lighter than honey oak). Keep the brushed brass hinges and latch 100% untouched, keep the clear acrylic door glass, ceramic vase on top, rolled mats at bottom-right, curtains, wall, and camera angle 100% identical. 100% photorealistic interior photography.",
    ),
    (
        "tufted-sisal-rug-sand.jpg",
        "sisal-rug.jpg",
        "Re-render ONLY the rectangular woven Kenya sisal floor rug in this photo woven entirely in warm tonal Travertine Sand and oatmeal beige (#D5CBB8) natural sisal fibers (replacing all green squares with subtle tonal warm sand & natural tan geometric woven sisal blocks). Keep the 4 brass corner grommets untouched, keep the glossy travertine marble floor, sofa corner, sunlight streaks, shadows, and camera angle 100% identical. 100% photorealistic interior photography.",
    ),
    (
        "tufted-sisal-rug-alabaster.jpg",
        "sisal-rug.jpg",
        "Re-render ONLY the rectangular woven Kenya sisal floor rug in this photo woven entirely in crisp pale Alabaster ivory and warm off-white (#F6F4EF) bleached natural sisal fibers (replacing all green and dark tan squares with subtle tonal ivory & pale alabaster geometric woven sisal blocks). Keep the 4 brass corner grommets untouched, keep the glossy travertine marble floor, sofa corner, sunlight streaks, shadows, and camera angle 100% identical. 100% photorealistic interior photography.",
    ),
    (
        "weekender-pet-carrier-alabaster.jpg",
        "weekender-carrier.jpg",
        "Re-render ONLY the heavy canvas fabric body panels of the architectural pet weekender carrier bag in this photo in crisp matte Alabaster off-white heavy cotton canvas (#F6F4EF) with realistic canvas weave and soft natural creases. Keep all cognac brown leather handles, straps, piping, corner patches, brass buckles, side mesh window, plaster wall, stone surface, and camera angle 100% identical. 100% photorealistic editorial photography.",
    ),
    (
        "weekender-pet-carrier-olive.jpg",
        "weekender-carrier.jpg",
        "Re-render ONLY the heavy canvas fabric body panels of the architectural pet weekender carrier bag in this photo in rich architectural Muted Olive green heavy cotton canvas (#5E6B58) with realistic canvas weave and soft natural creases. Keep all cognac brown leather handles, straps, piping, corner patches, brass buckles, side mesh window, plaster wall, stone surface, and camera angle 100% identical. 100% photorealistic editorial photography.",
    ),
    (
        "weekender-pet-carrier-walnut.jpg",
        "weekender-carrier.jpg",
        "Re-render ONLY the heavy canvas fabric body panels of the architectural pet weekender carrier bag in this photo in deep warm Solid Walnut brown heavy cotton canvas (#5C4636) with realistic woven canvas texture and natural shadows. Keep all cognac leather handles, straps, piping, corner patches, brass buckles, side mesh window, plaster wall, stone surface, and camera angle 100% identical. 100% photorealistic editorial photography.",
    ),
    (
        "monochrome-walk-kit-sand.jpg",
        "walk-kit.jpg",
        "Re-render ONLY the waterproof BioThane dog leash and collar coiled on the stone ledge in this photo in warm matte Travertine Sand beige (#D5CBB8) BioThane with matching brushed champagne-sand hardware and crisp natural shadows on the limestone ledge. Keep the canvas and cognac leather carrier bag in the top-left corner, the pale limestone ledge, sunlit shadows, and camera angle 100% identical. 100% photorealistic product photography.",
    ),
    (
        "monochrome-walk-kit-sisal.jpg",
        "walk-kit.jpg",
        "Re-render ONLY the waterproof BioThane dog leash and collar coiled on the stone ledge in this photo in sleek deep Matte Charcoal Black (#1C1C1B) BioThane with matching matte black anodized hardware and crisp realistic shadows on the limestone ledge. Keep the canvas and cognac leather carrier bag in the top-left corner, the pale limestone ledge, sunlit shadows, and camera angle 100% identical. 100% photorealistic product photography.",
    ),
    (
        "raised-lip-silicone-mat-alabaster.jpg",
        "silicone-mat.jpg",
        "Re-render ONLY the rectangular raised-lip waterproof silicone pet feeding mat in this photo in crisp smooth matte Alabaster off-white silicone (#F6F4EF) with realistic soft beveled rim highlights and the clear water droplets resting cleanly on the corner. Keep the warm travertine marble floor tiles, sunlight reflection, shadows, and camera angle 100% identical. 100% photorealistic editorial photography.",
    ),
    (
        "raised-lip-silicone-mat-olive.jpg",
        "silicone-mat.jpg",
        "Re-render ONLY the rectangular raised-lip waterproof silicone pet feeding mat in this photo in rich architectural Muted Olive green smooth matte silicone (#5E6B58) with realistic soft beveled rim highlights and the clear water droplets resting cleanly on the corner. Keep the warm travertine marble floor tiles, sunlight reflection, shadows, and camera angle 100% identical. 100% photorealistic editorial photography.",
    ),
]


def call_gemini_image(out_name: str, ref_name: str | None, prompt: str):
    parts = []
    if ref_name:
        ref_path = os.path.join(BASE_DIR, ref_name)
        with open(ref_path, "rb") as f:
            b64 = base64.b64encode(f.read()).decode("ascii")
        parts.append({"inline_data": {"mime_type": "image/jpeg", "data": b64}})
    parts.append({"text": prompt})

    payload = {
        "contents": [{"parts": parts}],
        "generationConfig": {
            "responseModalities": ["IMAGE"],
            "imageConfig": {"aspectRatio": "4:3"},
        },
    }
    body = json.dumps(payload).encode("utf-8")

    last_err = None
    for model in MODELS:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
        for attempt in range(3):
            req = urllib.request.Request(
                url,
                data=body,
                headers={
                    "Content-Type": "application/json",
                    "x-goog-api-key": API_KEY,
                },
                method="POST",
            )
            try:
                with urllib.request.urlopen(req, timeout=90) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                # Extract image bytes from response
                for cand in data.get("candidates", []):
                    for part in cand.get("content", {}).get("parts", []):
                        inline = part.get("inlineData") or part.get("inline_data")
                        if inline and inline.get("data"):
                            raw = base64.b64decode(inline["data"])
                            arr = np.frombuffer(raw, np.uint8)
                            img = cv2.imdecode(arr, cv2.IMREAD_COLOR)
                            if img is None:
                                raise RuntimeError("Failed to decode returned image bytes")
                            # Standardize high-res crisp JPEG Q91
                            out_path = os.path.join(OUT_DIR, out_name)
                            cv2.imwrite(out_path, img, [cv2.IMWRITE_JPEG_QUALITY, 91])
                            return (out_name, model, img.shape)
                last_err = f"No image part returned by {model}: {str(data)[:200]}"
            except urllib.error.HTTPError as e:
                err_body = e.read().decode("utf-8", errors="ignore")[:300]
                last_err = f"HTTP {e.code} on {model}: {err_body}"
                if e.code in (429, 500, 503):
                    time.sleep(2.5 * (attempt + 1))
                    continue
                break  # Try next model on 400/404
            except Exception as e:
                last_err = f"{model} error: {e}"
                time.sleep(2.0)
    raise RuntimeError(f"Failed {out_name}: {last_err}")


def build_sheet(names):
    W, H = 384, 288
    cols = 3
    rows = (len(names) + cols - 1) // cols
    grid = np.full((rows * (H + 30), cols * W, 3), 246, dtype=np.uint8)
    for i, fname in enumerate(names):
        r, c = divmod(i, cols)
        img = cv2.imread(os.path.join(OUT_DIR, fname))
        if img is None:
            continue
        img = cv2.resize(img, (W, H), interpolation=cv2.INTER_AREA)
        y0, x0 = r * (H + 30), c * W
        grid[y0 + 30 : y0 + 30 + H, x0 : x0 + W] = img
        cv2.putText(
            grid,
            fname.replace(".jpg", ""),
            (x0 + 8, y0 + 21),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.46,
            (28, 28, 27),
            1,
            cv2.LINE_AA,
        )
    out = "mcp-out/validate-final-18-ai.jpg"
    cv2.imwrite(out, grid, [cv2.IMWRITE_JPEG_QUALITY, 91])
    print("Saved validation sheet:", out)


def main():
    done = []
    failed = []
    with ThreadPoolExecutor(max_workers=4) as ex:
        futs = {ex.submit(call_gemini_image, name, ref, prompt): name for name, ref, prompt in JOBS}
        for fut in as_completed(futs):
            name = futs[fut]
            try:
                res = fut.result()
                print("OK:", res[0], "via", res[1], res[2], flush=True)
                done.append(res[0])
            except Exception as e:
                print("FAIL:", name, e, flush=True)
                failed.append((name, str(e)))
    build_sheet([j[0] for j in JOBS])
    print(f"Summary: {len(done)}/18 succeeded, {len(failed)} failed")
    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
