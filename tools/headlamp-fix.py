#!/usr/bin/env python3
"""Darken a car's second headlight in a CCTV clip.

Usage: python3 tools/headlamp-fix.py IN.mp4 OUT.mp4 --dir right [--y0 200 --y1 330] [--debug DIR]

For a car seen side-on at night, both headlights can show as two bright
blobs at the front. This finds the bright lamp peaks in a road band on each
frame, groups them by car, and for any group with two or more peaks it
paints out the one furthest in the direction of travel (the far-side lamp),
using OpenCV inpainting so the patch takes the colours around it.
"""
import argparse, subprocess, os
import numpy as np
import cv2


def read_frames(path):
    p = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                        'stream=width,height,r_frame_rate', '-of', 'csv=p=0', path],
                       capture_output=True, text=True).stdout.strip().split(',')
    w, h = int(p[0]), int(p[1]); fps = p[2]
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'],
                         capture_output=True).stdout
    n = len(raw) // (w * h * 3)
    return np.frombuffer(raw, np.uint8).reshape(n, h, w, 3).copy(), fps


def write_frames(frames, fps, path):
    n, h, w, _ = frames.shape
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{w}x{h}',
                          '-r', fps, '-i', '-', '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p', path],
                         stdin=subprocess.PIPE)
    p.stdin.write(frames.tobytes()); p.stdin.close(); p.wait()


def peaks(lum, thresh, min_sep):
    """Local maxima above thresh, at least min_sep apart (strongest first)."""
    blur = cv2.GaussianBlur(lum, (0, 0), 1.5)
    dil = cv2.dilate(blur, np.ones((min_sep, min_sep), np.uint8))
    ys, xs = np.where((blur == dil) & (blur >= thresh))
    pts = sorted(zip(blur[ys, xs], xs, ys), reverse=True)
    keep = []
    for v, x, y in pts:
        if all((x - kx) ** 2 + (y - ky) ** 2 >= min_sep ** 2 for _, kx, ky in keep):
            keep.append((v, x, y))
    return keep


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('inp'); ap.add_argument('out')
    ap.add_argument('--dir', choices=['left', 'right'], required=True, help='direction of travel on screen')
    ap.add_argument('--y0', type=int, default=200); ap.add_argument('--y1', type=int, default=330)
    ap.add_argument('--thresh', type=float, default=215)
    ap.add_argument('--group', type=int, default=30, help='max px between the two lamps of the car')
    ap.add_argument('--dim', type=float, default=0.7)
    ap.add_argument('--dim-r', type=int, default=5)
    ap.add_argument('--dim-dx', type=int, default=0)
    ap.add_argument('--dim-dy', type=int, default=-1)
    ap.add_argument('--carry', type=int, default=0, help='frames to keep dimming after the far lamp merges')
    ap.add_argument('--contrast', type=float, default=20, help='how much brighter than its surroundings the far lamp must be')
    ap.add_argument('--far-min', type=float, default=120, help='min brightness of the far lamp')
    ap.add_argument('--debug')
    a = ap.parse_args()

    fr, fps = read_frames(a.inp)
    n, h, w, _ = fr.shape
    lum_all = fr[..., :].min(axis=3).astype(np.float32)
    # lights that never move (canopy, signs) are hot in most frames: ignore them
    static = (lum_all >= 150).mean(axis=0) > 0.3
    static = cv2.dilate(static.astype(np.uint8), np.ones((9, 9), np.uint8)).astype(bool)

    out = fr.copy(); log = []
    sgn = 1 if a.dir == 'right' else -1
    last = None
    for i in range(n):
        lum = lum_all[i].copy(); lum[static] = 0
        lum[:a.y0] = 0; lum[a.y1:] = 0
        pk = peaks(lum, a.thresh, 7)
        if not pk:
            continue
        # the near lamp is the brightest moving light in the band
        _, nx, ny = max(pk)
        # the far lamp sits just ahead of it, a little higher (further from the camera)
        cand = [p for p in peaks(lum, a.far_min, 5)
                if 5 <= sgn * (p[1] - nx) <= a.group and -12 <= p[2] - ny <= 4 and (p[1], p[2]) != (nx, ny)]
        if not cand:
            # once the far lamp has merged into the near lamp's glow, keep dimming
            # the spot where it was for a few more frames
            if last and i - last[0] <= a.carry:
                ox, oy = last[1] + a.dim_dx, last[2] + a.dim_dy
                fx, fy = int(nx + ox), int(ny + oy)
                mask = np.zeros((h, w), np.uint8)
                cv2.circle(mask, (fx, fy), a.dim_r, 255, -1)
                side = np.zeros_like(mask); mid = int((fx + nx) / 2)
                if sgn > 0: side[:, mid + 1:] = 255
                else: side[:, :mid] = 255
                mask &= side
                if mask.any():
                    out[i] = cv2.inpaint(fr[i], mask, 5, cv2.INPAINT_TELEA)
                    log.append((i, int(nx), int(ny), fx, fy, 'carry'))
            continue
        _, fx, fy = max(cand)
        # local background: median of a ring around the far lamp
        ring = lum_all[i][max(0, fy - 16):fy + 16, max(0, fx - 16):fx + 16]
        if lum_all[i][fy, fx] - np.median(ring) < a.contrast:
            continue
        gap = abs(fx - nx)
        r = int(max(4, min(gap * 0.5, 10)))
        mask = np.zeros((h, w), np.uint8)
        cv2.circle(mask, (int(fx), int(fy)), r, 255, -1)
        halo = (lum_all[i] > np.median(ring) + 25).astype(np.uint8) * 255
        roi = np.zeros_like(mask); cv2.circle(roi, (int(fx), int(fy)), int(r * 2), 255, -1)
        side = np.zeros_like(mask)
        mid = int((fx + nx) / 2)
        if sgn > 0: side[:, mid + 2:] = 255
        else: side[:, :mid - 1] = 255
        mask |= halo & roi & side
        mask = cv2.dilate(mask, np.ones((3, 3), np.uint8))
        out[i] = cv2.inpaint(fr[i], mask, 6, cv2.INPAINT_TELEA)
        log.append((i, int(nx), int(ny), int(fx), int(fy), r))
        last = (i, int(fx - nx), int(fy - ny))
    write_frames(out, fps, a.out)
    print(f'{n} frames, patched {len({l[0] for l in log})}')
    if a.debug:
        os.makedirs(a.debug, exist_ok=True)
        for i, x, y, r in log[::6]:
            pass
    for l in log[:200]:
        print(l)


if __name__ == '__main__':
    main()
