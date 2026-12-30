#!/usr/bin/env python3
"""
Generate realistic per-finish product variant photographs for MAQAR.
Uses precision polygon + GrabCut masks and CIELAB luminance-preserving
recoloring so ONLY the foreground product changes finish while the sunlit
UAE room, walls, pets, sofas, and travertine floors stay 100% untouched.
"""
import os
import sys
import cv2
import numpy as np

OUT_DIR = "public/images/variants"
os.makedirs(OUT_DIR, exist_ok=True)

# Target material profiles in BGR -> converted to CIELAB
# (target_bgr, l_strength, chroma_strength, detail_contrast)
FINISH_PROFILES = {
    "sand":      ((188, 204, 218), 0.55, 0.85, 1.00),  # #D9CEBE Travertine Sand
    "alabaster": ((236, 241, 245), 0.76, 0.92, 0.90),  # #F7F4EF Matte Alabaster
    "olive":     ((84, 108, 96),   0.62, 0.88, 1.04),  # #5E6B52 Muted Olive
    "ash":       ((172, 200, 216), 0.68, 0.86, 0.95),  # #D8C5A8 Light Ash
    "walnut":    ((58, 78, 108),   0.72, 0.90, 1.06),  # #6E5441 Solid Walnut
    "sisal":     ((36, 38, 40),    0.80, 0.96, 1.10),  # #1C1C1B Matte Charcoal/Black
}

def bgr_to_lab_pixel(bgr):
    arr = np.uint8([[list(bgr)]])
    return cv2.cvtColor(arr, cv2.COLOR_BGR2LAB)[0, 0].astype(np.float32)

def poly_mask(h, w, pts_norm):
    m = np.zeros((h, w), np.uint8)
    pts = np.array([[int(x * w), int(y * h)] for x, y in pts_norm], dtype=np.int32)
    cv2.fillPoly(m, [pts], 255)
    return m

PRODUCTS = [
    {
        "id": "credenza-litter-box",
        "src": "public/images/credenza-litter.jpg",
        "native": "walnut",
        "finishes": ["walnut", "alabaster", "ash", "sand"],
        "mode": "credenza_poly",
    },
    {
        "id": "monolith-sisal-post",
        "src": "public/images/monolith-sisal.jpg",
        "native": "walnut",
        "finishes": ["walnut", "sisal", "ash", "sand"],
        "mode": "monolith_poly",
    },
    {
        "id": "tilted-stoneware-feeder",
        "src": "public/images/tilted-bowls-only.jpg",
        "native": "sand",
        "finishes": ["sand", "alabaster", "olive"],
        "mode": "bowls_seeded",
    },
    {
        "id": "no-drill-window-hammock",
        "src": "public/images/window-hammock-only.jpg",
        "native": "sisal",
        "finishes": ["sand", "alabaster", "olive", "sisal"],
        "mode": "hammock_rails",
    },
    {
        "id": "open-top-litter-basin",
        "src": "public/images/litter-basin.jpg",
        "native": "alabaster",
        "finishes": ["sand", "alabaster", "olive"],
        "rect": (0.21, 0.30, 0.76, 0.77),
        "mode": "grabcut",
    },
    {
        "id": "sculptural-lounge-scratcher",
        "src": "public/images/wave-scratcher.jpg",
        "native": "sand",
        "finishes": ["sand", "alabaster", "olive"],
        "rect": (0.08, 0.24, 0.93, 0.81),
        "mode": "wave_clean",
    },
    {
        "id": "tufted-sisal-rug",
        "src": "public/images/sisal-rug.jpg",
        "native": "olive",
        "finishes": ["olive", "sand", "alabaster"],
        "rect": (0.05, 0.23, 0.94, 0.96),
        "mode": "grabcut",
    },
    {
        "id": "weighted-water-station",
        "src": "public/images/water-station.jpg",
        "native": "alabaster",
        "finishes": ["sand", "alabaster", "olive"],
        "rect": (0.18, 0.27, 0.82, 0.85),
        "mode": "grabcut",
    },
    {
        "id": "raised-lip-silicone-mat",
        "src": "public/images/silicone-mat.jpg",
        "native": "sand",
        "finishes": ["sand", "alabaster", "olive"],
        "rect": (0.11, 0.17, 0.90, 0.88),
        "mode": "grabcut",
    },
    {
        "id": "airtight-walnut-canister",
        "src": "public/images/walnut-canister.jpg",
        "native": "sand",
        "finishes": ["sand", "alabaster", "olive", "walnut"],
        "rect": (0.32, 0.35, 0.67, 0.84),
        "mode": "grabcut",
    },
    {
        "id": "wall-mount-nap-shelf",
        "src": "public/images/wall-nap-shelf.jpg",
        "native": "ash",
        "finishes": ["sand", "alabaster", "ash", "walnut"],
        "rect": (0.21, 0.34, 0.61, 0.56),
        "mode": "grabcut",
    },
    {
        "id": "botanical-teaser-wand",
        "src": "public/images/teaser-wand.jpg",
        "native": "ash",
        "finishes": ["sand", "alabaster", "ash"],
        "rect": (0.03, 0.02, 0.36, 0.98),
        "mode": "grabcut",
    },
    {
        "id": "monochrome-walk-kit",
        "src": "public/images/walk-kit.jpg",
        "native": "olive",
        "finishes": ["olive", "sand", "sisal"],
        "rect": (0.04, 0.10, 0.91, 0.80),
        "mode": "olive_walk",
    },
    {
        "id": "weekender-pet-carrier",
        "src": "public/images/weekender-carrier.jpg",
        "native": "sand",
        "finishes": ["sand", "alabaster", "olive", "walnut"],
        "rect": (0.12, 0.20, 0.96, 0.99),
        "mode": "canvas_bag",
    },
    {
        "id": "boucle-orthopedic-bed",
        "src": "public/images/boucle-bed.jpg",
        "native": "alabaster",
        "finishes": ["sand", "alabaster", "olive"],
        "rect": (0.08, 0.24, 0.91, 0.76),
        "mode": "boucle_seeded",
    },
    {
        "id": "slatted-oak-dog-crate",
        "src": "public/images/oak-crate.jpg",
        "native": "ash",
        "finishes": ["walnut", "alabaster", "ash"],
        "mode": "crate_poly",
    },
    {
        "id": "sisal-sleeve-refill-pack",
        "src": "public/images/sisal-refills.jpg",
        "native": "sisal",
        "finishes": ["sisal", "sand", "olive"],
        "rect": (0.10, 0.08, 0.87, 0.96),
        "mode": "refills_clean",
    },
]

def build_mask(img_bgr, cfg):
    h, w = img_bgr.shape[:2]
    mode = cfg.get("mode", "grabcut")
    lab = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2LAB)
    L, A, B = cv2.split(lab)
    hsv = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2HSV)
    bgd = np.zeros((1, 65), np.float64)
    fgd = np.zeros((1, 65), np.float64)

    if mode == "credenza_poly":
        cab = poly_mask(h, w, [
            (0.206, 0.415), (0.315, 0.402), (0.774, 0.431),
            (0.774, 0.750), (0.680, 0.838), (0.208, 0.720),
        ])
        excl_vase = poly_mask(h, w, [(0.315, 0.370), (0.478, 0.370), (0.478, 0.425), (0.315, 0.425)])
        # Only exclude the inner white basin inside the open cubby, keeping the wood side pillar intact
        excl_basin = poly_mask(h, w, [(0.610, 0.650), (0.676, 0.650), (0.676, 0.778), (0.610, 0.778)])
        bin_mask = cv2.bitwise_and(cab, cv2.bitwise_not(cv2.bitwise_or(excl_vase, excl_basin)))
    elif mode == "monolith_poly":
        table = poly_mask(h, w, [
            (0.203, 0.358), (0.320, 0.338), (0.658, 0.382),
            (0.658, 0.405), (0.514, 0.440), (0.514, 0.916),
            (0.495, 0.928), (0.218, 0.778),
        ])
        excl_cup = poly_mask(h, w, [(0.468, 0.300), (0.578, 0.300), (0.578, 0.395), (0.468, 0.395)])
        bin_mask = cv2.bitwise_and(table, cv2.bitwise_not(excl_cup))
    elif mode == "bowls_seeded":
        m = np.full((h, w), cv2.GC_BGD, dtype=np.uint8)
        cv2.ellipse(m, (int(0.39 * w), int(0.48 * h)), (int(0.22 * w), int(0.27 * h)), 0, 0, 360, cv2.GC_PR_FGD, -1)
        cv2.ellipse(m, (int(0.77 * w), int(0.40 * h)), (int(0.20 * w), int(0.25 * h)), 0, 0, 360, cv2.GC_PR_FGD, -1)
        cv2.ellipse(m, (int(0.39 * w), int(0.42 * h)), (int(0.14 * w), int(0.14 * h)), 0, 0, 360, cv2.GC_FGD, -1)
        cv2.ellipse(m, (int(0.39 * w), int(0.61 * h)), (int(0.11 * w), int(0.08 * h)), 0, 0, 360, cv2.GC_FGD, -1)
        cv2.ellipse(m, (int(0.77 * w), int(0.34 * h)), (int(0.13 * w), int(0.12 * h)), 0, 0, 360, cv2.GC_FGD, -1)
        cv2.ellipse(m, (int(0.77 * w), int(0.52 * h)), (int(0.10 * w), int(0.07 * h)), 0, 0, 360, cv2.GC_FGD, -1)
        m[int(0.74 * h):, :] = cv2.GC_BGD
        m[:int(0.16 * h), :] = cv2.GC_BGD
        m[int(0.56 * h):int(0.74 * h), int(0.53 * w):int(0.63 * w)] = cv2.GC_BGD
        cv2.grabCut(img_bgr, m, None, bgd, fgd, 5, cv2.GC_INIT_WITH_MASK)
        bin_mask = np.where((m == cv2.GC_FGD) | (m == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
        bin_mask = cv2.morphologyEx(bin_mask, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
    elif mode == "hammock_rails":
        left_tube = poly_mask(h, w, [
            (0.186, 0.580), (0.466, 0.625), (0.466, 0.680), (0.186, 0.632)
        ])
        right_tube = poly_mask(h, w, [
            (0.562, 0.618), (0.905, 0.536), (0.905, 0.576), (0.562, 0.692)
        ])
        bin_mask = cv2.bitwise_or(left_tube, right_tube)
    elif mode == "wave_clean":
        x1, y1, x2, y2 = cfg["rect"]
        rx, ry, rw, rh = int(x1 * w), int(y1 * h), int((x2 - x1) * w), int((y2 - y1) * h)
        mask = np.zeros((h, w), np.uint8)
        cv2.grabCut(img_bgr, mask, (rx, ry, rw, rh), bgd, fgd, 5, cv2.GC_INIT_WITH_RECT)
        bin_mask = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
        excl_rug = poly_mask(h, w, [(0.54, 0.63), (1.0, 0.58), (1.0, 1.0), (0.50, 1.0)])
        excl_shadow = poly_mask(h, w, [(0.12, 0.72), (0.38, 0.78), (0.38, 0.88), (0.12, 0.88)])
        bin_mask = cv2.bitwise_and(bin_mask, cv2.bitwise_not(cv2.bitwise_or(excl_rug, excl_shadow)))
        bin_mask = cv2.morphologyEx(bin_mask, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
    elif mode == "boucle_seeded":
        # Exact bed outline polygon intersected with GrabCut so wall above bed stays 100% untouched
        bed_poly = poly_mask(h, w, [
            (0.098, 0.335), (0.595, 0.258), (0.892, 0.345),
            (0.885, 0.618), (0.375, 0.738), (0.096, 0.605),
        ])
        bin_mask = bed_poly
    elif mode == "crate_poly":
        outer = poly_mask(h, w, [
            (0.145, 0.300), (0.558, 0.180), (0.900, 0.238),
            (0.896, 0.995), (0.160, 0.995),
        ])
        excl_vase = poly_mask(h, w, [(0.45, 0.08), (0.57, 0.08), (0.57, 0.235), (0.45, 0.235)])
        excl_rolls = poly_mask(h, w, [(0.73, 0.74), (1.0, 0.74), (1.0, 1.0), (0.73, 1.0)])
        excl_glass = poly_mask(h, w, [(0.230, 0.418), (0.478, 0.465), (0.478, 0.975), (0.238, 0.942)])
        excl = cv2.bitwise_or(cv2.bitwise_or(excl_vase, excl_rolls), excl_glass)
        bin_mask = cv2.bitwise_and(outer, cv2.bitwise_not(excl))
    elif mode == "olive_walk":
        x1, y1, x2, y2 = cfg["rect"]
        rx, ry, rw, rh = int(x1 * w), int(y1 * h), int((x2 - x1) * w), int((y2 - y1) * h)
        roi = np.zeros((h, w), np.uint8)
        roi[ry:ry+rh, rx:rx+rw] = 1
        H, S, V = cv2.split(hsv)
        # Strap is significantly darker & more saturated than the bright warm plaster (L ~ 200+)
        strap_px = (((L < 152) & (S >= 22)) | ((L < 188) & (S >= 36))) & (roi == 1)
        excl_bag = poly_mask(h, w, [(0.0, 0.0), (0.46, 0.0), (0.46, 0.34), (0.0, 0.54)])
        bin_mask = np.where(strap_px, 255, 0).astype(np.uint8)
        bin_mask[excl_bag == 255] = 0
        bin_mask = cv2.morphologyEx(bin_mask, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
        bin_mask = cv2.morphologyEx(bin_mask, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)))
    elif mode == "refills_clean":
        x1, y1, x2, y2 = cfg["rect"]
        rx, ry, rw, rh = int(x1 * w), int(y1 * h), int((x2 - x1) * w), int((y2 - y1) * h)
        mask = np.zeros((h, w), np.uint8)
        cv2.grabCut(img_bgr, mask, (rx, ry, rw, rh), bgd, fgd, 5, cv2.GC_INIT_WITH_RECT)
        bin_mask = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
        # Exclude floor shadow triangle below the rightmost sisal roll
        excl_floor = poly_mask(h, w, [(0.52, 0.96), (0.86, 0.65), (0.90, 0.99)])
        bin_mask[excl_floor == 255] = 0
        bin_mask = cv2.morphologyEx(bin_mask, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
    elif mode == "canvas_bag":
        x1, y1, x2, y2 = cfg["rect"]
        rx, ry, rw, rh = int(x1 * w), int(y1 * h), int((x2 - x1) * w), int((y2 - y1) * h)
        mask = np.zeros((h, w), np.uint8)
        cv2.grabCut(img_bgr, mask, (rx, ry, rw, rh), bgd, fgd, 5, cv2.GC_INIT_WITH_RECT)
        bag = (mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD)
        leather = (A > 136) & (L < 145)
        canvas = bag & (~leather)
        bin_mask = np.where(canvas, 255, 0).astype(np.uint8)
        bin_mask = cv2.morphologyEx(bin_mask, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
    else:
        x1, y1, x2, y2 = cfg["rect"]
        rx, ry, rw, rh = int(x1 * w), int(y1 * h), int((x2 - x1) * w), int((y2 - y1) * h)
        mask = np.zeros((h, w), np.uint8)
        cv2.grabCut(img_bgr, mask, (rx, ry, rw, rh), bgd, fgd, 5, cv2.GC_INIT_WITH_RECT)
        bin_mask = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
        kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
        bin_mask = cv2.morphologyEx(bin_mask, cv2.MORPH_OPEN, kernel)
        bin_mask = cv2.morphologyEx(bin_mask, cv2.MORPH_CLOSE, kernel)

    alpha = cv2.GaussianBlur(bin_mask.astype(np.float32) / 255.0, (5, 5), 1.1)
    return alpha


def recolor_product(img_bgr, alpha, finish_id):
    target_bgr, l_strength, c_strength, contrast = FINISH_PROFILES[finish_id]
    t_lab = bgr_to_lab_pixel(target_bgr)

    lab = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2LAB).astype(np.float32)
    L, A, B = cv2.split(lab)

    fg = alpha > 0.5
    if np.count_nonzero(fg) < 50:
        return img_bgr.copy()

    src_l_med = float(np.median(L[fg]))
    src_a_med = float(np.median(A[fg]))
    src_b_med = float(np.median(B[fg]))

    l_norm = np.clip((L - 40.0) / 200.0, 0.0, 1.0)
    spec_guard = 1.0 - 0.42 * np.power(l_norm, 3.0)

    l_target_eff = src_l_med * (1.0 - l_strength) + t_lab[0] * l_strength
    new_L = np.clip(l_target_eff + (L - src_l_med) * contrast, 12.0, 248.0)

    new_A = np.clip(128.0 + (t_lab[1] - 128.0) * c_strength * spec_guard + (A - src_a_med) * 0.22, 10.0, 245.0)
    new_B = np.clip(128.0 + (t_lab[2] - 128.0) * c_strength * spec_guard + (B - src_b_med) * 0.22, 10.0, 245.0)

    recolored_lab = cv2.merge([new_L, new_A, new_B]).astype(np.uint8)
    recolored_bgr = cv2.cvtColor(recolored_lab, cv2.COLOR_LAB2BGR).astype(np.float32)

    alpha_3 = alpha[:, :, None]
    blended = img_bgr.astype(np.float32) * (1.0 - alpha_3) + recolored_bgr * alpha_3
    return np.clip(blended, 0, 255).astype(np.uint8)


def main():
    only = set(sys.argv[1:]) if len(sys.argv) > 1 else None
    for cfg in PRODUCTS:
        pid = cfg["id"]
        if only and pid not in only:
            continue
        img = cv2.imread(cfg["src"])
        if img is None:
            print("MISSING:", cfg["src"])
            continue
        img = cv2.resize(img, (800, 600), interpolation=cv2.INTER_AREA)
        alpha = build_mask(img, cfg)
        cov = float(np.mean(alpha > 0.5)) * 100.0
        for fin in cfg["finishes"]:
            out_path = os.path.join(OUT_DIR, f"{pid}-{fin}.jpg")
            if fin == cfg["native"]:
                cv2.imwrite(out_path, img, [cv2.IMWRITE_JPEG_QUALITY, 90])
            else:
                res = recolor_product(img, alpha, fin)
                cv2.imwrite(out_path, res, [cv2.IMWRITE_JPEG_QUALITY, 90])
        print(f"OK {pid} (mask={cov:.1f}%): {', '.join(cfg['finishes'])}")


if __name__ == "__main__":
    main()
