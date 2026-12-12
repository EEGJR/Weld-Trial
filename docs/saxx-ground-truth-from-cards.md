# SAXX-201DGI U1.55 ground truth from Jr's real program cards (Drive, Dec 7 screenshots). Claude, 2026-12-12. OCR text, not re-verified against the unit.
Head SATF-X-76. Cards: "AXXAIR Orbital Welding Cheat Sheet.png" (0.250 WPS), "AXXAIR Welding Program Reference Cards.png" (0.250 + 0.500).

## 0.250" x 0.035" 316SS EP, 14F, Fusion, 2 levels
Tungsten 0.063 WG 20deg, length 2.441, flat tip 0.016, arc gap 0.035. Torch Ar 42.4 CFH, purge Ar 10.6 CFH, gas line 2 NO.
Start MANU, pregas 30.0 s, arc strike 21.5 A, preheat 1.7 s @21.5 A, upslope 1.0 s.
L1 180deg 24.0/12.0 A, 0.06/0.06 s, 3.94 in/min. L2 180deg 22.0/12.0 A. Overlap 30deg 21.0/12.0 A. All rotation <<<.
End: downslope 5.0 s, postweld 0.1 s @5.8 A, postgas 30.0 s, operator dynamic 0%.
Results: I=17.5 A, U=10.7 V, 1710 J/in, total 80.7 s. (older card: I=16.5 -> 1613 J/in)

## 0.500" x 0.049" 316 EP, F12
Arc gap 0.049, tungsten length L1 2.441 / L2 2.303 (as read). Strike/preheat 29.9 A, preheat 1.9 s, upslope 1.0 s.
L1 35.0/14.0 A, 0.10/0.10 s. L2 33.0/14.0 A. Overlap 29.0/14.0 A. 3.94 in/min. Result I=24.0 A U=11.0 V 2412 J/in, total 93.2 s.
Downslope for 0.500 not legible on card (trainer uses 4.3 s: UNCONFIRMED).

## Checks done
- Energy formula E=(k*I*U*60)/V, k=0.6: 1710, 1613, 2412 all reproduce from card I/U/V. The trainer already uses this formula.
- Trainer SAXX presets for 0.250 (14F) and 0.500 (F12) match these cards on currents, times, gap, strike/preheat.
## Still UNCONFIRMED / need Jr
- Full menu tree, limits/steps, alarm text (waiting on Axxair menu lookup chat output).
- 2 inch AB preset is flagged in code as placeholders (overlap, start, end).
- Trainer SAXX file shows "ORBIMAT 180 SW"/"OW 76 S" labels and an Orbimat note; Axxair vs Orbimat details may be mixed.
