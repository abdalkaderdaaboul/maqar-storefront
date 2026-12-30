#!/usr/bin/env python3
"""
Generate 3 genuine additional studio angles for every single FAYY product (17 x 3 = 51 photos)
via Gemini Image Generation API using each product's primary photograph as visual reference:
  - <id>-angle-2.jpg : Alternate side / elevated 3/4 architectural studio view
  - <id>-angle-3.jpg : Optical 85mm macro close-up of material & joinery craftsmanship
  - <id>-angle-4.jpg : Wide sunlit Abu Dhabi / Dubai apartment interior lifestyle view
Builds 3 visual contact sheets in mcp-out/ for full 1-by-1 quality review.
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

OUT_DIR = "public/images/gallery"
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs("mcp-out", exist_ok=True)

MODELS = [
    "gemini-3.1-flash-image",
    "gemini-2.5-flash-image",
]

STYLE_SUFFIX = (
    " Shot in 4:3 horizontal aspect ratio, natural sunlit UAE apartment daylight, warm pale travertine stone and "
    "limewash plaster architectural palette, tack-sharp editorial studio photography, zero text, zero watermarks, zero logos."
)

# (product_id, ref_image_path, side_angle_prompt, macro_detail_prompt, room_lifestyle_prompt)
PRODUCTS = [
    (
        "credenza-litter-box",
        "public/images/variants/credenza-litter-box-walnut.jpg",
        "Photograph the EXACT same slatted walnut credenza litter cabinet from the reference image, but from an opposite 45-degree side-angle with one fluted sliding door slid halfway open to reveal the clean recessed interior litter bay and ventilated back slats. Maintain exact walnut wood tone, proportions, and clean travertine floor.",
        "Optical 85mm macro close-up photograph of the EXACT slatted walnut credenza from the reference image, focusing tightly on the precision vertical fluted walnut wood slats, recessed sliding door track, and warm hand-rubbed matte wood grain with soft sunlit shadows and shallow depth of field.",
        "Wide architectural interior photograph showing the EXACT slatted walnut credenza litter cabinet from the reference image styled as a refined hallway console inside a sunlit Abu Dhabi high-rise apartment with pale travertine marble floors, tall sheer linen curtains, and a small ceramic vessel on top.",
    ),
    (
        "monolith-sisal-post",
        "public/images/variants/monolith-sisal-post-walnut.jpg",
        "Photograph the EXACT same walnut C-shaped sofa-corner sisal side table from the reference image, but from a reverse side-profile angle showing the open architectural C-frame sliding snugly around the arm of a cream bouclé sofa and the wrap-around woven dark Kenya sisal panel.",
        "Optical 85mm macro close-up photograph of the EXACT sofa-corner sisal side table from the reference image, focusing tightly on the dense 4.5 mm woven natural Kenya sisal scratching texture meeting the mitered solid walnut wood corner edge and hidden Velcro attachment seam, shallow depth of field.",
        "Wide sunlit living room photograph in a Dubai high-rise apartment showing the EXACT walnut sofa-corner sisal side table from the reference image protecting a cream bouclé sofa armrest beside floor-to-ceiling windows, with a relaxed cat lounging nearby on the travertine floor.",
    ),
    (
        "tilted-stoneware-feeder",
        "public/images/variants/tilted-stoneware-feeder-sand.jpg",
        "Photograph the EXACT same elevated 15-degree tilted matte stoneware pet bowl from the reference image from a pure low side-profile angle clearly highlighting its ergonomic 15-degree tilted rim geometry, wide shallow whisker-friendly profile, and heavy weighted pedestal base on pale travertine tile.",
        "Optical 85mm macro close-up photograph of the EXACT matte speckled stoneware pet bowl from the reference image, focusing tightly on the tactile unglazed-look matte ceramic speckle, smoothly beveled inner rim, and weighted base resting solidly on smooth stone tile.",
        "Wide architectural dining-corner photograph inside a bright Abu Dhabi apartment showing the EXACT tilted matte stoneware pet bowl from the reference image neatly set on a pale travertine kitchen floor beside warm oak cabinetry in soft morning sunlight.",
    ),
    (
        "no-drill-window-hammock",
        "public/images/variants/no-drill-window-hammock-sand.jpg",
        "Photograph the EXACT same minimalist no-drill suction-cup window cat hammock from the reference image from an elevated three-quarter side angle looking across the taut woven fabric sling and heavy-duty matte black steel cable supports mounted cleanly to high-rise apartment glass.",
        "Optical 85mm macro close-up photograph of the EXACT window cat hammock from the reference image, focusing tightly on the industrial-grade clear vacuum suction cup bracket locked cleanly onto glass, brushed black hardware joint, and durable textured oatmeal woven fabric sling.",
        "Wide sunlit Dubai Marina high-rise apartment photograph showing the EXACT no-drill window cat hammock from the reference image mounted on floor-to-ceiling glass overlooking a bright city horizon, with pale stone floors and minimalist living room furniture below.",
    ),
    (
        "open-top-litter-basin",
        "public/images/variants/open-top-litter-basin-sand.jpg",
        "Photograph the EXACT same high-wall matte architectural open-top litter basin and brushed steel scoop from the reference image from a high 45-degree top-down three-quarter angle showing the deep rounded interior bowl, low curved front step-in entry, and neatly resting metal scoop.",
        "Optical 85mm macro close-up photograph of the EXACT high-wall litter basin and brushed steel scoop from the reference image, focusing tightly on the matte mineral-finish rim curvature, heavy-gauge perforated brushed stainless steel scoop handle, and crisp contact shadow on travertine.",
        "Wide calm bathroom/hallway nook photograph inside a modern Abu Dhabi apartment showing the EXACT matte open-top litter basin and brushed steel scoop from the reference image tucked discreetly beside a pale plaster wall and travertine stone floor.",
    ),
    (
        "sculptural-lounge-scratcher",
        "public/images/variants/sculptural-lounge-scratcher-sand.jpg",
        "Photograph the EXACT same sculptural curved infinity-wave corrugated cardboard cat lounge scratcher from the reference image from a low front-side profile clearly emphasizing its S-curve arch, hollow tunnel opening, and crisp layered architectural silhouette on travertine floor.",
        "Optical 85mm macro close-up photograph of the EXACT curved wave cat scratcher from the reference image, focusing tightly on the dense virgin-pulp corrugated honeycomb flute edges, clean smooth outer rim laminations, and warm raking afternoon light.",
        "Wide sunlit living room photograph in a UAE apartment showing the EXACT sculptural wave cat lounge scratcher from the reference image positioned neatly beside a minimalist cream linen sofa and woven neutral rug over travertine stone tile.",
    ),
    (
        "tufted-sisal-rug",
        "public/images/variants/tufted-sisal-rug-olive.jpg",
        "Photograph the EXACT same woven geometric Kenya sisal cat scratcher rug with corner brass grommets from the reference image from an elevated flat-lay overhead angle showing the full rectangular tonal block weave and all four weighted corners lying perfectly flat.",
        "Optical 85mm macro close-up photograph of the EXACT woven Kenya sisal rug from the reference image, focusing tightly on the thick braided natural sisal weave texture, stitched border binding, and brushed brass corner grommet resting flat on glossy travertine tile.",
        "Wide minimalist Abu Dhabi apartment living room photograph showing the EXACT woven geometric Kenya sisal rug from the reference image anchored smoothly in front of a cream sofa and walnut coffee table with soft window sunlight streaming across the stone floor.",
    ),
    (
        "weighted-water-station",
        "public/images/variants/weighted-water-station-sand.jpg",
        "Photograph the EXACT same architectural ceramic pet water fountain from the reference image from an elevated three-quarter top-side angle clearly showing the gentle cascading water basin, smooth ceramic spout contour, and seamless cylindrical stoneware body.",
        "Optical 85mm macro close-up photograph of the EXACT matte stoneware pet water fountain from the reference image, focusing tightly on crystal-clear gentle rippling water flowing over the glazed ceramic lip and the subtle tactile speckled stoneware finish.",
        "Wide bright UAE apartment dining nook photograph showing the EXACT matte stoneware pet water fountain from the reference image placed cleanly beside a pale travertine wall and oak baseboard with soft natural morning light.",
    ),
    (
        "raised-lip-silicone-mat",
        "public/images/variants/raised-lip-silicone-mat-sand.jpg",
        "Photograph the EXACT same minimalist rectangular raised-lip matte silicone pet feeding mat from the reference image from a low oblique side angle highlighting the crisp 6 mm spill-retaining perimeter lip gripping flush against glossy porcelain tile.",
        "Optical 85mm macro close-up photograph of the EXACT matte silicone feeding mat from the reference image, focusing tightly on the rounded 6 mm raised corner edge, velvety matte food-grade silicone surface with two tiny clean water droplets beading on it, and flush grip on travertine.",
        "Wide sunlit Abu Dhabi kitchen corner photograph showing the EXACT matte raised-lip silicone feeding mat from the reference image neatly framing a ceramic pet bowl on polished travertine tile beside pale oak cabinets.",
    ),
    (
        "airtight-walnut-canister",
        "public/images/variants/airtight-walnut-canister-sand.jpg",
        "Photograph the EXACT same cylindrical matte stoneware pet food canister with solid walnut lid from the reference image, now shown with the turned walnut wood lid lifted and resting right beside the ceramic jar revealing the clean white food-grade silicone airtight gasket ring.",
        "Optical 85mm macro close-up photograph of the EXACT stoneware and walnut canister from the reference image, focusing tightly on the hand-turned solid dark walnut knob, rich wood grain rim, and crisp transition into the matte speckled stoneware cylinder.",
        "Wide bright UAE apartment kitchen counter photograph showing the EXACT stoneware and walnut canister from the reference image styled effortlessly beside minimalist ceramic mugs on a pale travertine countertop in warm morning light.",
    ),
    (
        "wall-mount-nap-shelf",
        "public/images/variants/wall-mount-nap-shelf-sand.jpg",
        "Photograph the EXACT same minimalist wall-mounted curved wood cat nap shelf with felt top pad from the reference image from an opposite three-quarter underside/profile angle showing the hidden floating bracket seam and clean bentwood curve against the plaster wall.",
        "Optical 85mm macro close-up photograph of the EXACT wall-mounted cat nap shelf from the reference image, focusing tightly on the soft natural wool-felt top pad inset flush into the smoothly beveled wood edge and architectural wall-mount joinery.",
        "Wide sunlit Abu Dhabi villa / high-rise wall photograph showing two of the EXACT wall-mounted cat nap shelves from the reference image staggered gracefully beside floor-to-ceiling windows and pale linen curtains above a calm living area.",
    ),
    (
        "botanical-teaser-wand",
        "public/images/variants/botanical-teaser-wand-ash.jpg",
        "Photograph the EXACT same turned wood cat teaser wand with wrapped linen grip and handmade linen tassel from the reference image laid horizontally at a relaxed diagonal across a pale travertine coffee table edge with the cord and tassel gracefully curved.",
        "Optical 85mm macro close-up photograph of the EXACT wooden teaser wand from the reference image, focusing tightly on the tightly coiled natural linen cord wrap at the rod tip, smooth satin-sanded wood grain, and hand-knotted natural linen fringe tassel.",
        "Wide sunlit living room photograph showing the EXACT turned wooden teaser wand with linen tassel from the reference image resting naturally across the armrest of a cream bouclé sofa beside a walnut side table — looking like calm decor.",
    ),
    (
        "monochrome-walk-kit",
        "public/images/variants/monochrome-walk-kit-olive.jpg",
        "Photograph the EXACT same minimalist waterproof matte leash, collar, and cylindrical waste-bag pouch walk set from the reference image arranged in a crisp architectural flat-lay overhead composition on a pale travertine bench showing the complete 3-piece kit.",
        "Optical 85mm macro close-up photograph of the EXACT monochrome waterproof walk set from the reference image, focusing tightly on the matte-coated waterproof Biothane-style webbing texture, satin brushed brass clasp hardware, and neat tonal stitching.",
        "Wide sunlit UAE apartment entryway photograph showing the EXACT monochrome waterproof leash and pouch set from the reference image draped cleanly on a minimalist wooden wall peg beside a travertine console and woven doormat.",
    ),
    (
        "weekender-pet-carrier",
        "public/images/variants/weekender-pet-carrier-sand.jpg",
        "Photograph the EXACT same structured canvas and cognac leather architectural weekender pet carrier from the reference image from a three-quarter rear-side angle showing the breathable tonal mesh side window, structured stitched base, and leather luggage sleeve.",
        "Optical 85mm macro close-up photograph of the EXACT canvas and leather weekender pet carrier from the reference image, focusing tightly on the heavy woven organic cotton canvas texture, saddle-stitched cognac leather strap anchor, and brushed brass zipper pull.",
        "Wide bright Dubai apartment entryway photograph showing the EXACT canvas and leather weekender pet carrier from the reference image resting beside a travertine console bench and sunlit front corridor, ready for a vet visit or weekend trip.",
    ),
    (
        "boucle-orthopedic-bed",
        "public/images/variants/boucle-orthopedic-bed-sand.jpg",
        "Photograph the EXACT same structured architectural rectangular bouclé orthopedic pet bed from the reference image from an elevated rear three-quarter angle clearly showing the crisp boxy bolster walls, tailored French piping seams, and removable center cushion.",
        "Optical 85mm macro close-up photograph of the EXACT structured bouclé pet bed from the reference image, focusing tightly on the rich looped textured bouclé upholstery weave, crisp tailored corner seam piping, and supportive memory-foam edge structure.",
        "Wide sunlit Abu Dhabi living room photograph showing the EXACT structured bouclé orthopedic pet bed from the reference image placed harmoniously beside a low minimalist cream sofa and pale travertine stone floor in soft afternoon light.",
    ),
    (
        "slatted-oak-dog-crate",
        "public/images/variants/slatted-oak-dog-crate-walnut.jpg",
        "Photograph the EXACT same slatted walnut architectural side-table pet crate with clear acrylic door and brass hardware from the reference image, now photographed from the opposite side angle with the clear front door swung cleanly open revealing the cushioned cozy den interior.",
        "Optical 85mm macro close-up photograph of the EXACT slatted wooden side-table crate from the reference image, focusing tightly on the brushed brass hinge and latch mounted onto rich walnut timber slats beside the crystal-clear beveled door edge.",
        "Wide sunlit UAE apartment living room photograph showing the EXACT slatted walnut side-table pet crate from the reference image functioning as an elegant sofa end table with a ceramic lamp and coffee cup on top beside sheer linen curtains.",
    ),
    (
        "sisal-sleeve-refill-pack",
        "public/images/variants/sisal-sleeve-refill-pack-sisal.jpg",
        "Photograph the EXACT same rolled replacement natural Kenya sisal scratching sleeves and liner refill kit from the reference image from an overhead flat-lay angle with one sisal panel unrolled flat to show its heavy industrial Velcro hook-and-loop backing strips neatly arranged beside the rolled spare.",
        "Optical 85mm macro close-up photograph of the EXACT replacement Kenya sisal refill sleeve from the reference image, focusing tightly on the dense braided 4.5 mm natural sisal cord texture, crisp bound fabric edge, and peeled-back heavy-duty Velcro fastener strip.",
        "Wide bright Abu Dhabi apartment studio table photograph showing the EXACT replacement Kenya sisal refill sleeves from the reference image neatly boxed and laid out on a pale travertine bench ready for a 10-second furniture refresh.",
    ),
]


def encode_img(path):
    with open(path, "rb") as f:
        return base64.b64encode(f.read()).decode("utf-8")


def generate_one(out_name, ref_path, prompt):
    out_path = os.path.join(OUT_DIR, out_name)
    if os.path.exists(out_path) and os.path.getsize(out_path) > 20_000:
        img = cv2.imread(out_path)
        if img is not None:
            return (out_name, "cached", img.shape)

    parts = []
    if ref_path and os.path.exists(ref_path):
        parts.append({"inlineData": {"mimeType": "image/jpeg", "data": encode_img(ref_path)}})
    parts.append({"text": prompt + STYLE_SUFFIX})

    payload = json.dumps({
        "contents": [{"parts": parts}],
        "generationConfig": {"responseModalities": ["IMAGE"]},
    }).encode("utf-8")

    last_err = None
    for model in MODELS:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={API_KEY}"
        for attempt in range(3):
            req = urllib.request.Request(
                url,
                data=payload,
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            try:
                with urllib.request.urlopen(req, timeout=90) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                for cand in data.get("candidates", []):
                    for part in cand.get("content", {}).get("parts", []):
                        inline = part.get("inlineData") or part.get("inline_data")
                        if inline and inline.get("data"):
                            raw = base64.b64decode(inline["data"])
                            arr = np.frombuffer(raw, np.uint8)
                            img = cv2.imdecode(arr, cv2.IMREAD_COLOR)
                            if img is None:
                                raise RuntimeError("Failed to decode image bytes")
                            # Normalize cleanly to crisp 4:3 (1200x900) center-cropped if slightly off
                            h, w = img.shape[:2]
                            target_ratio = 4.0 / 3.0
                            cur_ratio = w / float(h)
                            if abs(cur_ratio - target_ratio) > 0.05:
                                if cur_ratio > target_ratio:
                                    new_w = int(h * target_ratio)
                                    x0 = (w - new_w) // 2
                                    img = img[:, x0 : x0 + new_w]
                                else:
                                    new_h = int(w / target_ratio)
                                    y0 = (h - new_h) // 2
                                    img = img[y0 : y0 + new_h, :]
                            img = cv2.resize(img, (1200, 900), interpolation=cv2.INTER_AREA)
                            cv2.imwrite(out_path, img, [cv2.IMWRITE_JPEG_QUALITY, 90])
                            return (out_name, model, img.shape)
                last_err = f"No image part from {model}"
            except urllib.error.HTTPError as e:
                err_body = e.read().decode("utf-8", errors="ignore")[:240]
                last_err = f"HTTP {e.code} on {model}: {err_body}"
                if e.code in (429, 500, 503):
                    time.sleep(2.5 * (attempt + 1))
                    continue
                break
            except Exception as e:
                last_err = f"{model} err: {e}"
                time.sleep(2.0)
    raise RuntimeError(f"Failed {out_name}: {last_err}")


def build_contact_sheets(all_jobs):
    # 3 sheets of ~18 tiles (3 cols x 6 rows = 6 products per sheet, 3 angles per row!)
    W, H = 360, 270
    per_sheet = 18  # 6 products x 3 angles
    for s_idx in range(0, len(all_jobs), per_sheet):
        chunk = all_jobs[s_idx : s_idx + per_sheet]
        cols = 3
        rows = (len(chunk) + cols - 1) // cols
        canvas = np.full((rows * (H + 28), cols * W, 3), 246, dtype=np.uint8)
        for i, (fname, _, _) in enumerate(chunk):
            r, c = divmod(i, cols)
            img = cv2.imread(os.path.join(OUT_DIR, fname))
            if img is None:
                continue
            tile = cv2.resize(img, (W, H), interpolation=cv2.INTER_AREA)
            y0, x0 = r * (H + 28), c * W
            canvas[y0 + 28 : y0 + 28 + H, x0 : x0 + W] = tile
            cv2.putText(
                canvas,
                fname.replace(".jpg", ""),
                (x0 + 6, y0 + 19),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.42,
                (28, 28, 27),
                1,
                cv2.LINE_AA,
            )
        out = f"mcp-out/gallery-sheet-{(s_idx // per_sheet) + 1}.jpg"
        cv2.imwrite(out, canvas, [cv2.IMWRITE_JPEG_QUALITY, 88])
        print("Saved sheet:", out, flush=True)


def main():
    jobs = []
    for pid, ref, p_side, p_macro, p_room in PRODUCTS:
        jobs.append((f"{pid}-angle-2.jpg", ref, p_side))
        jobs.append((f"{pid}-angle-3.jpg", ref, p_macro))
        jobs.append((f"{pid}-angle-4.jpg", ref, p_room))

    done = []
    failed = []
    with ThreadPoolExecutor(max_workers=6) as ex:
        futs = {ex.submit(generate_one, name, ref, prompt): name for name, ref, prompt in jobs}
        for fut in as_completed(futs):
            name = futs[fut]
            try:
                res = fut.result()
                print("OK:", res[0], "via", res[1], res[2], flush=True)
                done.append(res[0])
            except Exception as e:
                print("FAIL:", name, e, flush=True)
                failed.append((name, str(e)))

    build_contact_sheets(jobs)
    print(f"Summary: {len(done)}/{len(jobs)} succeeded, {len(failed)} failed", flush=True)
    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
