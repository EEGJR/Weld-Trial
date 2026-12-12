# SAXX-200 manual notes (ManualsLib, 196 pp, English ~pp 44-80). Claude 2026-12-12. SAXX-200 vs Jr's SAXX-201DGI U1.55: SAME model? UNCONFIRMED. Everything below UNCONFIRMED for the real unit. Page fetches are summaries, not verbatim.
URL: https://www.manualslib.fr/manual/41023/Axxair-Saxx-200.html?page=N
- p56: tube prep + bevel params; "save these information which will be the base for 1 to 10 programs"; inside gas must be added by creating/modifying programs manually; hold save button 2 s.
- p64 (4.5 cooling unit, 4.6 competitor heads): Welding > MANU; "Start calibration"; alarm "5A" for missing cooling unit; cooler stops after 5 min if no weld started.
- p68: "Gas-electrode" button; gas line adjustment; minimum 4 l/min torch, 1 l/min inside gas, max 50 l/min; gas stop delay 90 s; gas alarm tolerance %.
- p72 (4.8 Adjustment menu): screens Welding (gas flow alarm on/off), USB key, Machine list, HMI (units, language, date/hour), Identification (administrator only), Print; behind right arrow: Wifi, EN50504, Counter, AXXAIR. USB save not automatic, hold left button 2 s.
- Still to read: 4.1 (parameter detail), alarms section (French "Alarmes" p36 -> English ~p76?), data acquisition.
- Compare: trainer SAXX already has Active alarms, Counter, Network/Wifi, Machine list-like screens, "Administrator only", Data Log, "Internal gas"/"External gas" min/max flow labels (see docs/current-saxx-trainer-labels.md on branch).

## 2026-12-12 8am pass: alarms (4.9 p74 + p75) and programming pages
Manual alarm list: 0A ALL STOP; 1A Inverter-communication; 1B Low supply <94V; 1C High supply >265V; 1D Inverter-General; 1E Inverter-Temperature; 2B Low welding voltage <4V; 2C Ignition aborted; 2D High welding voltage >25V; 2E Welding voltage drift >3V (closed head only); 3A ext gas min <4 l/min; 3B int gas min <1 l/min; 3C-3F gas % alarms (only if enabled); 4A-4J rotation axis (board, communication, current, voltage, board temp, functioning, direction, no speed, wrong speed/motor temp); 5A cooler presence; 5B cooler flow; 6A-6G wire axis. After an alarm wait 20 s before power cycle; log holds up to 1000 welds.
Trainer vs manual: 0A,1B,1C,2B,2C,2D,3A-3F,5A,5B match text and thresholds (94 V, 265 V, 4 V, 25 V, 4 and 1 l/min).
- MISMATCH (UNCONFIRMED, p75 layout jumbled): trainer "4B = Rotation axis - Current"; manual reads 4B = Communication, 4C = Current.
- Missing in trainer: 1A, 1D, 1E, 2E (trainer says not simulated), 4A, 4C-4J, 6A-6G (wire feed, probably not needed for fusion).
Other: tacking auto 4-8 tacks; level angles total 360; modify by percentage (all levels + overlap, can't exceed machine limits); smooth/pulsed speed toggle; direction toggle; hold save 2 s. Wifi remote = Proface Remote HMI app.
