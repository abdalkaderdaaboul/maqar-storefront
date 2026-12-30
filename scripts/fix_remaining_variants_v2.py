#!/usr/bin/env python3
"""
Precision fix pass for the 4 high-res (1152x864) products + 4 minor polishes,
then regenerates the full 57-image validation sheets.
"""
import os
import cv2
import numpy as np

from fix_remaining_variants import (
    BASE_DIR,
    OUT_DIR,
    bgr_to_lab_f,
    lab_f_to_bgr,
    recolor_lab,
    poly_mask,
    grabcut_from_poly,
    save_jpg,
    build_validation_sheets,
)


def fix_canister_1152():
    base = cv2.imread(os.path.join(BASE_DIR, "walnut-canister.jpg"))
    h, w = base.shape[:2]
    assert (w, h) == (1152, 864), (w, h)
    # Exact stoneware cylinder below walnut lid seam
    pts = [
        (390, 319), (465, 331), (575, 336), (685, 331), (758, 316),
        (758, 662), (728, 692), (660, 710), (575, 716), (485, 710),
        (418, 690), (392, 665),
    ]
    m = poly_mask((h, w), pts)
    alab = recolor_lab(base, m, target_L=90.0, target_a=0.3, target_b=3.4, L_scale=0.84, chroma_preserve=0.06, feather=1.5)
    olive = recolor_lab(base, m, target_L=43.0, target_a=-8.5, target_b=14.5, L_scale=0.88, chroma_preserve=0.08, feather=1.5)
    walnut = recolor_lab(base, m, target_L=28.5, target_a=9.0, target_b=16.0, L_scale=0.82, chroma_preserve=0.06, feather=1.5)
    save_jpg("airtight-walnut-canister-alabaster.jpg", alab)
    save_jpg("airtight-walnut-canister-olive.jpg", olive)
    save_jpg("airtight-walnut-canister-walnut.jpg", walnut)


def fix_rug_1152():
    base = cv2.imread(os.path.join(BASE_DIR, "sisal-rug.jpg"))
    h, w = base.shape[:2]
    assert (w, h) == (1152, 864), (w, h)
    rug_pts = [(74, 468), (636, 210), (1068, 344), (538, 768)]
    m = poly_mask((h, w), rug_pts)
    # Exclude the 4 brass corner grommets
    for cx, cy in [(126, 465), (642, 224), (1022, 348), (536, 712)]:
        cv2.circle(m, (cx, cy), 16, 0, -1)

    lab = bgr_to_lab_f(base)
    L, a, b = lab[:, :, 0], lab[:, :, 1], lab[:, :, 2]

    # Detect olive-green geometric blocks inside rug (a < 1.2 & L < 66)
    green_block = ((m > 128) & (a < 1.0) & (L < 68.0)).astype(np.float32)
    green_block = cv2.GaussianBlur(green_block, (11, 11), 3.0)

    nat = (m > 128) & (a >= 1.8) & (L >= 56.0)
    nat_L = float(np.median(L[nat])) if np.any(nat) else 69.0
    blk_L = float(np.median(L[(m > 128) & (a < 0.5)])) if np.any((m > 128) & (a < 0.5)) else 46.0

    # Equalize olive blocks cleanly into warm natural sisal weave
    L_eq = L + green_block * ((nat_L - blk_L) * 0.78)
    a_eq = a * (1.0 - green_block) + 2.8 * green_block
    b_eq = b * (1.0 - green_block) + 15.5 * green_block
    unified = lab_f_to_bgr(np.stack([np.clip(L_eq, 2, 98), a_eq, b_eq], axis=-1))

    sand = recolor_lab(unified, m, target_L=72.0, target_a=2.8, target_b=16.8, L_scale=0.86, chroma_preserve=0.14, feather=1.5)
    alab = recolor_lab(unified, m, target_L=86.5, target_a=0.4, target_b=4.5, L_scale=0.72, chroma_preserve=0.08, feather=1.5)
    save_jpg("tufted-sisal-rug-sand.jpg", sand)
    save_jpg("tufted-sisal-rug-alabaster.jpg", alab)


def fix_carrier_full():
    base = cv2.imread(os.path.join(BASE_DIR, "weekender-carrier.jpg"))
    h, w = base.shape[:2]
    lab = bgr_to_lab_f(base)
    L, a, b = lab[:, :, 0], lab[:, :, 1], lab[:, :, 2]

    # Exact outer silhouette of ENTIRE carrier bag body (up to x=758!)
    bag_poly = [
        (110, 272), (168, 248), (370, 195), (562, 152), (628, 134),
        (695, 166), (748, 218), (758, 492), (734, 520), (508, 600),
        (160, 600), (120, 525), (110, 340),
    ]
    bag_m = poly_mask((h, w), bag_poly)
    # Exclude ALL cognac leather straps, piping, corner leather, and zipper tape
    leather = (a > 6.8) & (b > 12.0)
    # Exclude dark metal hardware / rings & shadows inside D-ring / dark side mesh
    mesh = poly_mask((h, w), [(134, 374), (244, 426), (250, 599), (144, 540)]) > 0
    # Exclude zipper track & brass rings (low brightness narrow metallic strips)
    # Keep canvas pixels: warm beige linen (a < 6.8, L > 34)
    canvas = ((bag_m > 0) & (~leather) & (~mesh) & (L > 32.0)).astype(np.uint8) * 255
    # Exclude olive strap peeking at bottom right corner (x>660, y>515)
    cv2.fillPoly(canvas, [np.array([(655, 600), (745, 515), (800, 515), (800, 600)])], 0)
    canvas = cv2.morphologyEx(canvas, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)))
    canvas = cv2.morphologyEx(canvas, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))

    olive = recolor_lab(base, canvas, target_L=43.0, target_a=-8.5, target_b=15.0, L_scale=0.86, chroma_preserve=0.06, feather=1.0)
    walnut = recolor_lab(base, canvas, target_L=30.5, target_a=8.8, target_b=16.5, L_scale=0.84, chroma_preserve=0.06, feather=1.0)
    save_jpg("weekender-pet-carrier-olive.jpg", olive)
    save_jpg("weekender-pet-carrier-walnut.jpg", walnut)


def fix_water_1152():
    base = cv2.imread(os.path.join(BASE_DIR, "water-station.jpg"))
    h, w = base.shape[:2]
    assert (w, h) == (1152, 864), (w, h)
    pts = [
        (228, 462), (236, 408), (290, 358), (424, 304), (466, 258),
        (532, 232), (605, 230), (674, 258), (722, 308), (850, 354),
        (916, 405), (928, 462), (904, 558), (836, 650), (740, 706),
        (604, 728), (455, 718), (332, 668), (255, 578),
    ]
    m = poly_mask((h, w), pts)
    sand = recolor_lab(base, m, target_L=75.0, target_a=2.8, target_b=16.2, L_scale=0.90, feather=1.8, highlight_protect=0.58)
    olive = recolor_lab(base, m, target_L=44.5, target_a=-8.5, target_b=14.2, L_scale=0.86, feather=1.8, highlight_protect=0.68)
    save_jpg("weighted-water-station-sand.jpg", sand)
    save_jpg("weighted-water-station-olive.jpg", olive)


def polish_four_minor():
    # 1. open-top-litter-basin-sand: zero wall brightening on left
    base = cv2.imread(os.path.join(BASE_DIR, "litter-basin.jpg"))
    ai_olive = cv2.imread(os.path.join(OUT_DIR, "open-top-litter-basin-olive.jpg"))
    ai_r = cv2.resize(ai_olive, (base.shape[1], base.shape[0]), interpolation=cv2.INTER_AREA)
    diff = np.linalg.norm(base.astype(np.float32) - ai_r.astype(np.float32), axis=-1)
    h, w = base.shape[:2]
    m = (diff > 40.0).astype(np.uint8) * 255
    roi = np.zeros((h, w), dtype=np.uint8)
    cv2.rectangle(roi, (int(w * 0.22), int(h * 0.28)), (int(w * 0.76), int(h * 0.78)), 255, -1)
    m = cv2.bitwise_and(m, roi)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)))
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (11, 11)))
    n, labels, stats, _ = cv2.connectedComponentsWithStats(m, 8)
    if n > 1:
        best = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
        m = np.where(labels == best, 255, 0).astype(np.uint8)
    cnts, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    m_filled = np.zeros_like(m)
    cv2.drawContours(m_filled, cnts, -1, 255, -1)
    sand = recolor_lab(base, m_filled, target_L=75.0, target_a=2.6, target_b=16.5, L_scale=0.92, feather=1.5)
    save_jpg("open-top-litter-basin-sand.jpg", sand)

    # 2. monochrome-walk-kit-sand: capture shadowed olive undersides cleanly too
    wk = cv2.imread(os.path.join(BASE_DIR, "walk-kit.jpg"))
    h, w = wk.shape[:2]
    hsv = cv2.cvtColor(wk, cv2.COLOR_BGR2HSV)
    lab = bgr_to_lab_f(wk)
    H, S = hsv[:, :, 0], hsv[:, :, 1]
    L, a = lab[:, :, 0], lab[:, :, 1]
    bag_excl = poly_mask((h, w), [(0, 0), (int(w * 0.34), 0), (int(w * 0.31), int(h * 0.38)), (0, int(h * 0.41))])
    # Broad olive strap mask including dark shadowed edges (low L, greenish hue)
    strap = (
        (bag_excl == 0)
        & (
            ((H >= 20) & (H <= 72) & (S >= 20) & (a < 0.2))
            | ((L < 48.0) & (a < 1.5) & (H >= 15) & (H <= 85))
        )
    ).astype(np.uint8) * 255
    strap = cv2.morphologyEx(strap, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)))
    strap = cv2.morphologyEx(strap, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)))
    wk_sand = recolor_lab(wk, strap, target_L=74.0, target_a=2.8, target_b=17.0, L_scale=0.78, chroma_preserve=0.04, feather=1.0)
    save_jpg("monochrome-walk-kit-sand.jpg", wk_sand)

    # 3. sculptural-lounge-scratcher: catch the tiny top-right sliver completely
    wv = cv2.imread(os.path.join(BASE_DIR, "wave-scratcher.jpg"))
    pts = [
        (74, 330), (78, 276), (102, 230), (144, 206), (192, 206),
        (258, 222), (332, 232), (402, 204), (466, 158), (512, 145),
        (568, 150), (682, 175), (718, 198), (738, 245), (736, 292),
        (708, 346), (666, 378), (632, 380), (588, 364), (538, 360),
        (478, 380), (424, 416), (370, 458), (324, 481), (294, 481),
        (244, 468), (164, 438), (108, 410), (80, 372),
    ]
    m_wv = poly_mask(wv.shape, pts)
    m_gc = grabcut_from_poly(wv, pts, erode_px=12, dilate_px=8, iters=4)
    # Union the tight curve boundary with GrabCut so ZERO cardboard edge is ever missed
    m_wv = cv2.bitwise_or(m_gc, cv2.erode(m_wv, np.ones((5, 5), np.uint8)))
    m_wv = cv2.bitwise_and(m_wv, cv2.dilate(poly_mask(wv.shape, pts), np.ones((5, 5), np.uint8)))
    save_jpg("sculptural-lounge-scratcher-alabaster.jpg", recolor_lab(wv, m_wv, target_L=86.5, target_a=0.4, target_b=3.8, L_scale=0.72, chroma_preserve=0.05, feather=1.1))
    save_jpg("sculptural-lounge-scratcher-olive.jpg", recolor_lab(wv, m_wv, target_L=42.0, target_a=-8.5, target_b=14.5, L_scale=0.80, chroma_preserve=0.06, feather=1.1))

    # 4. sisal-sleeve-refill-pack-sisal: deepen the 3 converted rolls to match true jet-charcoal black
    rf = cv2.imread(os.path.join(BASE_DIR, "sisal-refills.jpg"))
    lab_rf = bgr_to_lab_f(rf)
    L_rf, b_rf = lab_rf[:, :, 0], lab_rf[:, :, 2]
    stack_poly = [
        (92, 428), (118, 376), (144, 345), (145, 306), (208, 255),
        (210, 206), (265, 165), (482, 54), (534, 58), (568, 98),
        (566, 152), (595, 166), (630, 198), (628, 256), (656, 286),
        (680, 342), (674, 384), (425, 576), (368, 568), (324, 535),
        (262, 536), (205, 502), (145, 502), (102, 468),
    ]
    sm = poly_mask(rf.shape, stack_poly)
    beige_m = ((sm > 0) & (b_rf > 8.0) & (L_rf > 22.0)).astype(np.uint8) * 255
    beige_m = cv2.morphologyEx(beige_m, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
    beige_m = cv2.bitwise_and(beige_m, sm)
    all_black = recolor_lab(rf, beige_m, target_L=11.5, target_a=0.2, target_b=0.8, L_scale=0.30, chroma_preserve=0.03, feather=1.0)
    save_jpg("sisal-sleeve-refill-pack-sisal.jpg", all_black)


if __name__ == "__main__":
    fix_canister_1152()
    fix_rug_1152()
    fix_carrier_full()
    fix_water_1152()
    polish_four_minor()
    build_validation_sheets()
