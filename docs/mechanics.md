# Mechanics

All dimensions in mm. Heights are measured from the ground.

## Current build

Dimensions taken from the STEP export of the Fusion 360 design
("Aluminium telescope mount"), corrected with measurements of the real parts. The
telescope tube is not in that export; its size comes from the earlier Fusion 360
design. Heights in this table are from the bottom of the extrusions; the feet add
about 50.

| Part | Description |
| --- | --- |
| T base | Two 30×60 aluminium extrusions (Motedis 30×60L I-type, slot 6, round Ø4.9 core holes for M6) standing on edge (60 tall): a 650 crossbar and a 350 stem butting against the middle of it. Two 60×60 angle brackets at the junction. |
| Feet | Three ball-joint levelling feet ("Pied 40", M8 × 80 threaded rod, Motedis series 15 PA), one at each end of the T, in the bottom slot. Screwed in fully they raise the extrusions about 50; adjustable. |
| Azimuth support | 95 × 70 × 9.5 plate on top of the stem, at the middle of the stem (175 from the crossbar). Four 30×30 blocks (type B, slot 8), about 30 long, two on each side of the stem under the plate, held with 90° brackets and hammer T-nuts, so they can be moved. |
| Azimuth bearing | "95x70 turntable" case: two 95 × 70 × 9.5 plates with an axial thrust ball bearing between them (heights 60–79). |
| Azimuth drive | NEMA 17 on an 82 × 39.5 × 3 plate, fixed to the base about 132 from the axis. GT2 pulley with 250 teeth (Ø158.6, Ø161 over the flanges, 10 thick) on the turning part, at height 79–89. |
| L | 45×90 extrusion, cut from one 1000 bar: a 380 bar lying flat (90 horizontal, height 89–134), centred on the azimuth axis, and a 620 arm standing on one end of it (height 134–754), its wide faces along the bar. Motedis 45×90 type B, slot 10, two core holes that take M12. One 85 × 85 corner bracket, 90 wide, in the inner corner. |
| Altitude bearing | Second "95x70 turntable" case on the inner wide face of the arm, centred 120 below the top of the arm (height ≈ 634). |
| Altitude drive | NEMA 17 on a motor plate beside the arm, about 150 below the altitude axis. GT2 pulley with 250 teeth and holes to attach the tube. |
| Telescope | Tube 900 long, about Ø145, hanging over the 380 bar, fixed to the altitude pulley with "tube attach" blocks. |
| Electronics case | 90 × 150 × 73 case on the outer face of the arm near its top (height ≈ 604–776): single-board computer, 5-inch HDMI screen, emergency stop button. |

## Problem: play in the bearings

- An axial thrust bearing only carries load along its axis. In this L layout:
  - the altitude bearing carries the tube's weight sideways (radial load) plus a
    twisting moment, because the tube hangs to one side of the arm;
  - the azimuth bearing carries the weight plus a tipping moment whenever the centre
    of gravity of the turning part is not on the axis.
- The angle the tube can rock through is about gap ÷ length. Example: a 0.05 gap over
  a 15 long seat gives about 11′. At 150× (6 mm eyepiece on a 900 focal length) the
  field of view is about 20′ and Jupiter is about 45″ across.
- To keep movement under a few arc-seconds the gap would have to be 1–2 µm. Only
  preload (bearings clamped against each other) reaches that; spacing the bearings
  apart reduces whatever remains.

## Redesign: the same bearing kit on both axes

Each axis gets a 20 mm steel shaft through the 45 mm thickness of the bar, with a
flange bearing bolted on each wide face. The thrust bearings and the 95x70 cases are
no longer used.

### Flange bearing UCFL204GP

Gopart brand, sold by Kramp. Dimensions as listed by retailers (to be checked on the
real part): bore 20, length 113, width 60, height 33.3, flange 11 thick, two Ø12 bolt
holes 90 apart, cast iron housing, self-aligning insert, grease nipple, two set
screws.

### Mounting on a 90 wide face

- A 90 wide face has two slots 45 apart and no slot in the middle.
- The bearing is turned 30° from the length of the bar: each bolt then lands in one
  slot, about 39 either side of the hole along the bar.
- M8 bolts with large washers (DIN 9021) and T-nuts: 45-series slots usually take
  M8, while the bearing holes are Ø12.
- Ø24 hole through the 45 thickness, in the middle of the face between the slots.
  The bearings locate the shaft, so the hole does not need to be precise.
- With the bearing centre about 15 from its mounting face, the two bearings of an
  axis are about 75 apart.

### Fitting (same on both axes)

1. Drill the Ø24 hole (step drill, from both sides).
2. Bolt a bearing on each face, bolts snug. Push the shaft through, then tighten the
   bolts; the self-aligning inserts line up with the shaft.
3. Tighten the set screws of one bearing. Push the other bearing's inner ring firmly
   toward the bar and tighten its set screws. This removes the play.

Thread-locker on the set screws keeps them from loosening.

### Azimuth

- The shaft stands in a round-flange shaft holder STHRB20 (aluminium, 32 long,
  Ø28 hub, Ø50 × 8 flange with 4 × Ø5.5 holes on Ø39, two M5 set screws) on the
  existing plate, now cut to 90 × 90 × 6.7 (threaded for the screws below). The
  plate sits on top of the 30×60 stem, centred on it, held by two 30×30 angle
  brackets with T-nuts in the stem's slots; the 30×30 blocks are no longer used.
- No shaft collar: the set screws of the two bearings' inner rings hold the head
  on the shaft.
- A printed ring (8 thick, Ø51 inside, Ø88 outside) lies around the holder's
  flange. The printed 250-tooth pulley (the old one is broken) lies on the flange
  and the ring, its Ø28.5 bore over the hub.
- Four M6 screws on a 48 × 48 square (Ø68, at 45°), with DIN 125 washers, go
  through the pulley web and the ring (Ø6.6 holes) into the plate's threads: they
  fix the pulley to the plate and take the motor torque. Washer, web and ring add
  15.6, so an M6 × 22 fills the 6.7 plate; an M6 × 25 sticks out 2.7 below it.
- The holder is held to the base by four M5 socket head screws (DIN 912) through
  its flange: two into the plate's threads (M5 × 20), two into hammer-head
  T-nuts. Their heads (Ø8.4 × 5) sit in four Ø9.5 notches in the pulley, on Ø39
  and open to its bore, on the square's centre lines between the M6 screws. The
  pulley does not touch them, and a hex key or the whole screw passes through
  the notch. The pulley still centres on the hub on the four arcs of the bore
  between the notches.
- The azimuth motor moves from the base to under the arm end of the 380 bar, below
  the arm and the electronics box, and turns with the L. Its cable to the box
  stays short; the battery on the other end partly balances it. It sits 152.4 from the axis: with a 20-tooth motor pulley, that
  is the centre distance of a 610 closed GT2 belt. The battery and the electronics
  are on the L too, so no cable crosses the turning joint.
- The motor's face is bolted to a Motedis NEMA 17 motor plate (82 × 39.5 × 3
  aluminium), which hangs from the bar's bottom slots on a printed spacer (80 tall,
  four M6 × 20 screws and T-nuts). Sliding the spacer along the bar tensions the belt.
- Turning the head, the lowest parts (the motor and its pulley) clear the T by
  about 7.7 in the model; setting the bearings higher on the shaft adds to it.
- The bearing stack is taller than the current case: in the model, standing on its
  feet, the 380 bar sits at height 220–265. The bearings slide on the shaft
  until their set screws are tightened, so the head height is set at assembly:
  line the motor pulley up with the 250-tooth pulley's teeth.

### Altitude

- The shaft crosses the arm 70 below its top (height ≈ 818 in the model).
- Pulley and motor move to the outer face of the arm. The pulley is the azimuth
  one without the notches: four Ø5.5 holes on Ø39 instead, and a Ø20.4 bore
  that centres it on the shaft. It lies flat on the flange of a second STHRB20
  holder on the outer end of the shaft, hub toward the bearing (about 3 clear of
  the outer bearing's insert), bolted to it with four M5 × 20 screws and nuts.
- The motor sits 152.4 below the shaft (610 closed GT2 belt, as on azimuth), on a
  Motedis motor plate held 63 from the arm by a printed spacer bolted into the
  arm's slots. The spacer is above the motor, under the pulley (plate and spacer
  turned half a turn about the motor's axis), which leaves the arm below the
  motor free. Sliding the spacer down tensions the belt.
- On the inner face, a third STHRB20 holder carries a 100 × 121 × 8 aluminium
  plate with the original Omegon tube clasp. The plate has 4 M5 tapped holes on
  Ø39 for the holder (at 45°, M5 × 20 screws cut to 16 so they stay flush with the
  clasp side) and the clasp's two Ø6.6 holes 60 apart. The tube can
  slide −60 / +40 in the clasp for balancing, and comes out when the clasp is
  opened.
- The motor torque reaches the tube through the two altitude holders' set screws.
  Set screws barely bite a hardened shaft, so the shafts are plain bright steel
  (C45 or S235, Ø20 h9): drill a shallow seat for each set screw, add
  thread-locker, and fix the two altitude holders with retaining compound (for
  example Loctite 638 or 648). The altitude shaft never has to come apart.
- A new, smaller electronics box without a screen sits lower on the outer face
  (90 × 173 × 62, see [Electronics box](#electronics-box)), because the outer
  bearing and pulley take the current case's place.
- The joystick and buttons are in a hand-held unit on a cable, not on the mount.
- Near the zenith the back of the tube clears the top of the azimuth shaft by
  about 97 (worst balancing position).
- Shafts: two Ø20 × 200 rods, not cut. Azimuth: from the base plate to about 18
  above the upper bearing. Altitude: flush with the tube-side holder, sticking out
  about 16 on the pulley side, through the pulley's bore.

### Belt tensioner

Status: designed, to be drawn in SolidCraft (`cad/belt-tensioner.solidcraft`), then
printed and tested. The dimensions below come from a draft checked for collisions
against the model of the mount.

![From below: belt slack, belt tight; the parts](../cad/belt-tensioner.png)

Frees the azimuth belt for transport without moving the motor. No spring; every new
part is printed. The two spans of the belt form a V, open toward the 250-tooth pulley.
A carriage slides along its middle, under the motor plate, with a roller outside each
span: toward the big pulley it pinches both spans, toward the motor it frees them.

- The motor is bolted once, about 2.7 closer to the axis than the taut position (149.7
  instead of 152.4): 4.0 of slack in the belt. The carriage takes it up in 23 of
  travel; each roller then presses its span in by 11.
- Computed forces: each roller carries 0.37 × the belt tension, and the carriage is
  pushed toward the motor with the same 0.37 ×: about 11 N for a tension of 30 N.
- Clearances in the draft: 7.7 above the T (as the motor pulley's hub), 3.4 from the
  big pulley when tight, 1.4 between the belt and the fixed parts.
- First setting: loosen the motor spacer, wedge the carriage about 3.5 from the big
  pulley, pull the motor outward until the belt is tight, tighten the spacer. One
  notch is left to tighten more.
- PETG, about 30 g in all, no supports.

Dimensions. x from the azimuth axis toward the motor, y across, z in the axes of the
assembly's *Azimuth drive* component (where x is reversed): underside of the motor plate
at z 89.5, belt from 79.5 to 85.5, top of the T at 62.8.

| Part | Dimensions |
| --- | --- |
| Rail | x 90 to 134, z 77.5 to 89.5, against the plate. Outline, half widths: 8 from z 77.5 to 81.5, 45° flanks to 5 at 84.5, 5 up to 89.5. Three Ø3.4 holes on the centre line at x 97.7, 107.7, 117.7 (the plate-to-spacer screws), Ø6.4 counterbores from below that leave 4: M3 × 12 instead of M3 × 8. Underside: V grooves across, every 2, 0.7 deep, 1.4 wide, one of them at x 96.4. Printed plate side down. |
| Carriage: body | x from −9 to +17 around the rollers' axis, half width 12, z 70.5 to 88.9. Channel: the rail's outline grown by 0.25 on every face, its floor at z 77.2. Rollers' axis at x 96.4 tight, 119.4 slack. Printed on its floor. |
| Carriage: arms | 14 wide, z 70.5 to 77.2, out to y ±34, ends rounded R7. On each: a Ø11 boss up to z 77.6, then a Ø8 pin up to 89.8, split by a 1.8 slot from z 80 up, with a ridge 0.4 high at z 87.7 to 88.7 (sloped both sides). |
| Carriage: wedge slot | Right through in y, x +7.5 to +16.5 from the rollers' axis. Top at z 78.4. Floor at z 74.3 on the centre line, sloping 1:12 (lower toward the handle's side). |
| Roller (two) | Bore Ø8.5, body Ø16, flanges Ø20, z 77.8 to 87.4. Flange rims 0.4; the lower one slopes to the body over 0.8, the upper one at 45° over 2. |
| Wedge | 8.5 wide (x +7.75 to +16.25), y −19 to +27, top at z 77.5, underside on the slot's floor: 3.2 thick on the centre line, 1:12. On top, ridges along y every 2, 0.6 high, 1.2 wide, up to y +14, in line with the rail's grooves. Handle: y +27 to +38, z 70.5 to 77.5, Ø3.2 hole for a cord. Printed on its side. |

- The wedge presses the carriage's 45° faces onto the rail's flanks, which takes out the
  play. Its ridges mesh with the grooves, so the carriage cannot creep back. One notch is
  0.74 of belt length.
- The carriage goes on the rail from the axis side, with the head off the base. Then the
  wedge holds it there; on the base, the big pulley and the motor pulley keep it on.

### Battery

- LiFePO4 12.8 V 6 Ah. Sizes vary. The model uses 151 × 65 × 95, the usual size of
  a 12 V 7 Ah lead-acid case (about 0.8 kg for LiFePO4).
- At the far end of the 380 bar, opposite the arm. It sits in a printed cradle that
  hooks over the end of the bar, bolts into the bar's two top slots with T-nuts,
  and holds the battery with straps.
- It overhangs the end of the bar by about 4 cm, so it stays about 5 cm clear of the
  tube rings when the tube points at the zenith.
- It sits on the other side of the azimuth axis from the arm, so it partly balances
  the arm's weight.
- Its XT60 lead plugs into the BATT socket of the [power box](#power-box) under
  the bar; the box's OUT cable runs along the side of the bar and up the arm to the
  case. Wiring and runtime: [architecture](architecture.md#power).
- Not bought yet: the cradle in the model is a placeholder, and the battery module
  will be designed to the real battery.

### Power box

[`cad/power-box.solidcraft`](../cad/power-box.solidcraft), STLs next to it
(`power-box.stl`, `power-box-lid.stl`). It holds a 12 V 10 A mains supply
(60 × 143 × 40) and the MAIN/OFF/BATT selector, so the mount runs on mains or on
the battery. The battery itself goes in a separate module, to be designed once it
is bought, that plugs into the box's BATT socket. Wiring:
[architecture](architecture.md#power).

- Under the far end of the 380 bar, below the battery: hung from the bar's two
  bottom slots by four M6 screws (button head, slot-10 M6 T-nuts) through the
  4 thick floor, 100 apart along the bar, 45 across. The box starts 64 from the
  azimuth axis (clear of the lower bearing housing) and ends 52 past the end of
  the bar. It turns with the head; its lowest point (the lid, 147 high) clears
  the azimuth pulley by 9 and is above everything else on the base.
- Box 178 × 90 × 70 plus a 3 lid, walls 3, vertical corners rounded R3: as wide
  as the bar. Only the cord
  cleats stick out on one side. Inside 172 × 84 × 66: a 41 wide supply pocket,
  a 2 partition and a 41 wide bay beside it. An 18 space at the outer end, beyond
  the supply, holds the mains entry.
- The supply lies on its side (40 wide, 60 tall, 143 long), its terminal face
  towards the bay. The partition stops 35 short of the supply's outer end, so its
  wires go straight into the bay. It sits on four ribs 4 tall on the floor (the
  M6 heads fit between them); two pads on the lid hold it against the ribs, so it
  stays put with the box upside down. It is not screwed: the pocket walls
  (0.5 clear), an inner corner column and two end stops at its outer end keep it
  in place. Its own threaded base holes could take screws through the floor once
  their positions are measured.
- Lid screws: four M3 into heat-set inserts (Ø4 × 7) in 9 × 9 corner columns.
  Three run full height; the one over the switch is only 12 deep, under the lid.
- End panel (outer end): the LA38 selector in a plain Ø22.3 hole, in front of the
  bay (its contact blocks sit in the bay). A small key (1.5 wide, 0.8 into the
  hole) at the top, as mounted, fits the indent in the switch's thread so it
  cannot turn; file it down if it is too big. Seen from outside with the box
  mounted, the positions are engraved 0.6 deep (4 high): MAIN at the upper left,
  OFF at the top, BATT at the upper right. The box hangs upside down, so in the
  design (and on the print bed) the key is at the bottom and the labels read
  upside down. To fit the switch: unclip the base with the contact blocks from the
  operator, unscrew the ring nut, put the operator through the hole from outside
  with its indent on the key, screw the nut back on from inside (panel 3 thick;
  LA38 takes 1–6) and clip the base back on. The left contact block (MAIN) takes
  the supply's +12 V, the right one (BATT) the battery's +. The mains cord (Ø6.8)
  comes in through a Ø7.2 hole on the supply side, tied to an anchor behind it
  (4 × 2.5 tunnel for a cable tie).
- Bay side wall: two female XT60, OUT (to the electronics box, male–male cable)
  nearer the axis and BATT (from the battery module) nearer the end, in the same
  hole and 5.5 lip as on the electronics box. Their names are engraved above them
  (as mounted), 4 high and 0.6 deep.
- Cord wrap: two cleats on the supply side, 138 apart, each a post 28 long
  (diamond section, 12 × 12) and a 40 × 70 flange with R10 corners and its outer
  edge rounded R1.5. The 4 m mains cord stays
  connected and is wound round them (about 12 turns) when the mount runs on the
  battery.
- Seven vent slots 3 × 28 in the lid. The lid is underneath once mounted, so they
  face down.
- Printed open side up, no supports (the cleat posts' diamond section and the
  short corner column's bridge print as they are); the lid flat. 178 long: it
  fits the A1 mini's 180 bed, without a brim.

### Electronics box

[`cad/electronics-box.solidcraft`](../cad/electronics-box.solidcraft), STLs next
to it (`electronics-box.stl`, `electronics-box-lid.stl`).

- 90 wide, like the arm, 173 tall, 59 deep plus a 3 lid. Walls 3, back 4.1. It
  stands on the outer 90 face of the arm, its long side vertical, the lid facing
  away from the arm.
- Four Ø5.5 holes in the back, on the arm's two slots (45 apart), 84 apart
  vertically: M5 screws into slot-10 T-nuts, put in from inside with the lid off.
- Main PCB on four M3 heat-set inserts in standoffs 6 tall (back of the PCB 10 from the
  back face, room for 27 of parts on top). Its USB edge faces a side wall, the
  screw terminals face down.
- That side wall has two Ø3.2 holes for the 3 mm LEDs, which lie on the PCB and
  stick out 6.7 past its edge (hole centres 1.5 above the PCB surface), and an opening for the ESP32 board's USB
  port nearest the GPS and hand-unit pins (the end of the ESP32 board is about
  0.85 past the PCB edge). There the wall is thickened inwards to 0.15 from the
  port: a 13.5 × 9 pocket from outside (R2 corners, 1.5 chamfer on its rim)
  takes the plug's moulding, and a 10 × 4.8 hole through the remaining 0.6
  skin takes its metal shell. Port centre as
  measured: about 5.5 above the PCB surface, and 17.6 from the PCB edge on the
  GPS side (its side 13.1 from that edge).
- Top: Ø22.5 hole for the E-stop, 31 from the back face and 11 off the centre
  line, away from the GPS. The box is 62 deep with the lid so that the E-stop's
  Ø60 legend plate fits on the flat of the top face: 1 from the front and back
  edges, and its side edge where the corner rounding starts. The 38 × 30
  contact block, about 45 tall, goes in with its 30 side across the box (38
  front to back, inside the 4.1–59 depth); it then ends 1.2 from the GPS
  antenna fins.
- GPS board on four M3 inserts (30 × 20) on the back wall, beside the E-stop.
- GPS antenna (25.46 × 25.16 board) pressed between two 1.6 thick fins under the
  top wall, 25.4 apart, patch towards the top wall, its back edge against the
  back wall. The fins are 8 deep.
- Bottom: a hole for the female XT60 (16.1 × 8.5 outside; hole 16.5 × 8.9). As
  on the Amass XT60-F drawing, both corners of one short end are chamfered,
  2.9 along by 2.6 across, leaving a 3.7 flat. A 1.6 thick lip, 5 tall, goes
  round the hole inside, so the socket sits in 8 of plastic, held with hot glue.
- Bottom: a Ø15 hole for the GX16-8 socket, with two Ø3.4 holes 21 apart for its
  M3 screws.
- Motor cables leave through a 9 × 16 slot in the back wall, in line with one arm
  slot, and run hidden in that slot.
- Lid: four M3 screws (socket, pan or button head) into inserts in the corner
  columns, heads in Ø6.5 × 3 counterbores. The lid is 5 thick at the screws.
- Printed on its back, no supports.

### Hand unit

[`cad/hand-unit.solidcraft`](../cad/hand-unit.solidcraft), STLs next to it
(`hand-unit-bottom.stl`, `hand-unit-top.stl`, `hand-unit-button.stl`, print three
buttons). The design also holds mock-ups of the breadboard, the joystick and the
switches, which are not printed.

- Electronics on a solderable 400-point breadboard
  ([tebl Breadboard 400](https://github.com/tebl/breadboard/tree/main/Breadboard%20400):
  81.28 × 53.34, two Ø3 holes on the centre line, 66.04 apart).
- Gamepad shape for two hands, 125.5 × 87.2 × 32.7: a body round the breadboard
  and two grips towards the user. Walls 2.5. Top edge rounded R6, bottom edge R4.
  A bottom tray (13 tall) and a top shell, joined by four M3 screws from below
  (heads in Ø6.5 counterbores) into M3 heat-set inserts (Ø4 holes) in columns of
  the top shell: two beside the back corners of the breadboard, two in the grips.
- Breadboard on two posts 5 tall, its two holes on M3 inserts: underside 7.5 above
  the outer bottom face. The breadboard's height is set by the posts, not by the
  soldering.
- Joystick (KY-023 module, PCB 26.5 × 34.2 measured, four holes taken as 27 × 20)
  screwed under the top shell on four bosses with M3 inserts, so the thumb force
  goes into the case, not into solder joints, and its height does not depend on
  the breadboard. The module lies above the right end of the breadboard, its 34.2
  side front to back, its PCB 6 above the breadboard; it connects by five wires.
  Stick axis 36 right of and 3 in front of the breadboard centre (`joy_x`,
  `joy_y`); Ø24 opening in the top, which clears the corners of the stick's 16.6
  square frame. The top face is 16 above the module PCB (`joy_top_h`); the top of
  the stick is about 30 above it, so 14 above the top face.
- Three 12 × 12 tactile switches on the breadboard, each across the centre gap
  (pins in rows 6.35 either side of the centre line, 5.08 apart), centred on
  columns 7, 12 and 17 of 30 from the left (x = −21.59, −8.89, 3.81 from the
  breadboard centre), pressed flat on the board. Printed buttons, Ø9, in Ø9.5
  guide tubes under the top, 3 above the top face. Each rests on its switch's
  actuator (`sw_h` = 7.3 above the breadboard) and a Ø11.5 flange under the tube
  keeps it in. Switches of another height need `sw_h` changed and the buttons
  printed again.
- One 3 mm LED, on 3.3 V and GND through a resistor (for example 4.7 kΩ for a dim
  red light), as a power indicator: the 8-wire cable has no free wire for an LED
  driven by the firmware. It sits in a Ø3.1 hole in a boss under the top (5.5
  thick in all), above the middle button, 18 behind it: pushed in from inside up
  to its rim and glued, on two wires, so the length of its legs does not matter.
- Cable: Ø6.5 hole in the back wall, half in each shell, so it clamps the cable
  when the case is closed. A cable tie inside takes the pull.
- Printed with no supports: the bottom on its floor, the top on its top face, the
  buttons on their flange.

### Slot covers

[`cad/slot-cover-10-flat.solidcraft`](../cad/slot-cover-10-flat.solidcraft), STLs
next to it: `slot-cover-10-flat-100.stl` and `slot-cover-10-flat-25.stl` (modules
100 and 25 long), `slot-cover-10-flat-25-end.stl` (25, no tab, to finish a run).
They close the slots of the 45×90 L where cables run (motor cables down the arm
below the electronics box, the battery cable along the bar and up the arm).

- Slot sizes from the Motedis STEP model of the 45×90L B-type slot 10
  (`45x90L_N10_B.stp`): 10.0 opening from 1.8 to 5.8 deep; flat lip undersides
  6.0 below the face; chamber 20.1 wide, its floor a V about 15 deep. At the
  mouth, a recess 11.6 wide and 1.5 deep, chamfered 0.5 at the face. Parameters
  `slot_w`, `lip_t` (face to lip underside) and `recess_w`.
- Cap 11.4 × 1.5 in the recess, flush with the face, chamfered 0.3 on its outer
  edges.
- Modules snap end to end: a round tab (Ø4.4 on a 3 wide neck, 5.9 long) on one
  end of the cap fits a socket in the next module's cap (0.15 clearance). Any
  multiple of 25 is made from 100 and 25 modules, with an end module last. The
  socket of the first module stays open.
- One pair of clips every 25: two walls 1.2 thick, 8.55 tall, 0.4 clear of the
  sides of the opening. Each wall is fixed to the cap over its first 3 and free
  over 12, standing in a window cut through the cap (0.4 gap inside, 0.3
  outside), so it bends sideways. A barb on the last 5 sticks out 0.8 past the
  opening. Its underside slopes about 28° and meets the lip corner at 6.0.
- The 6.8 wide channel between the walls and the rest of the chamber hold the
  cables.
- A mock slot body in the design, drawn from the STEP model, shows the fit; it is
  not printed.
- Printed flat on the cap, no supports; the walls bend within the layers. Other
  lengths: set `pitch` (a multiple of `clip_pitch`); unsuppress `End piece: no
  tab` for an end module.

### Motor cable hoods

[`cad/motor-cable-hood.solidcraft`](../cad/motor-cable-hood.solidcraft), STLs next
to it: `motor-cable-hood-az.stl` (hood 54 long) and `motor-cable-hood-alt.stl`
(37). Each covers a motor's cable from its connector across the gap to the
extrusion, and is one module of the slot-cover chain there.

- Both motors sit centred on their extrusion with their back toward it: AZ 40
  below the bar's bottom face, ALT 23 from the arm's outer face. Their side faces
  are 21.15 from the extrusion's centre line, beside the slots (22.5), so one design
  serves both: the hood goes in the slot on the motor's connector side, level with
  the connector. Turn the motor on its plate (90° steps) so its connector faces
  that slot; for the other slot, mirror the part in the slicer.
- In the model: AZ in the bar's bottom slot, the module running from the connector
  toward the arm end of the bar (it ends 0.6 short of it, clear of the motor
  spacer on the other side); ALT in the arm's slot, the module running down from
  the connector, below the motor, since the spacer is above it.
- Base: a slot-cover module 50 long (two 25 steps): the same 11.4 × 1.5 cap in the
  slot recess, chamfered 0.3, and the same clip walls and barbs, one pair per 25.
  Both ends have the slot covers' tab socket, so slot-cover modules plug in on
  either side (on the far side, a module turned round so its tab faces the hood);
  the chain carries on along the slot. A 3.8 × 10 window between the first pair
  of walls lets the wires into the slot.
- Hood: a three-sided channel, inside 10.5 × 16, walls 1.6, from the extrusion face
  to 14 past the motor's back, so it covers the connector. Its open side faces the
  motor: the wires are laid in from the side, and the motor body closes it where
  they leave the connector.
- Printed on its side, the hood's floor on the bed: the clip walls stand up on a
  45° foot and the hood's roof slopes at 45°, so no supports. PETG, about 6 g.
- The assembly's simplified profile has no recess, so each cap shows a 1.5 overlap
  with the extrusion there; nothing else touches.

### End caps

[`cad/extrusion-end-caps.solidcraft`](../cad/extrusion-end-caps.solidcraft), STLs
next to it: `end-cap-45x90.stl`, `end-cap-30x60.stl`, and `-notched` versions.
Sizes from the Motedis STEP models (45×90L B-type slot 10; 30×60L I-type slot 6,
ref. 019598).

- A 3 plate the size of the profile, corners R2, visible edges chamfered 0.8,
  and two hollow pins that push into the profile's two core holes (45×90: 45
  apart, eight lands Ø10.0; 30×60L: 30 apart, round Ø4.9).
- Each pin is split into prongs (slits 9 long), with a ridge near the tip (45°
  both sides) so it clicks in and holds. Pins 9 long.
  - 45×90: Ø10.2, ridge Ø10.9, hollow Ø6, four prongs (slits 1.2 along the axes).
  - 30×60L: Ø4.8 (0.1 under the hole), ridge Ø5.2, hollow Ø2, two prongs (one
    0.8 slit).
- Notched version: openings at every slot mouth (45×90: 12 × 15; 30×60L: 10 × 9),
  for ends where a cable leaves a slot. Unsuppress `Cable notches at the slot ends
  (variant)` in the design.
- Printed on the visible face, pins up, no supports. 45×90 about 17 g, 30×60
  about 8 g.

### Printed parts

- Printed: pulleys, motor spacers, azimuth pulley ring, battery cradle,
  electronics case, hand-unit case and buttons, drilling templates, cable guides.
- The motors are not carried by printed parts in bending: each one is bolted to an
  aluminium plate, and the printed spacer between the plate and the L is clamped by
  bolts, so it mostly works in compression. Belt pull is about 10–60 N; a printed
  bracket flexing 0.05 at the motor would turn the axis by about 2′ each time the
  torque reverses.
- Files: [`cad/pulley-gt2-250t.solidcraft`](../cad/pulley-gt2-250t.solidcraft)
  (azimuth) and [`cad/pulley-gt2-250t-altitude.solidcraft`](../cad/pulley-gt2-250t-altitude.solidcraft),
  each with its STL (three bodies that overlap by 0.1, fused by the slicer; about 145 g
  of PETG, no supports), [`cad/azimuth-motor-spacer.stl`](../cad/azimuth-motor-spacer.stl),
  [`cad/altitude-motor-spacer.stl`](../cad/altitude-motor-spacer.stl),
  [`cad/azimuth-pulley-ring.stl`](../cad/azimuth-pulley-ring.stl). The spacers
  take three M3 heat-set inserts (Ø5 outside, in Ø4.4 × 7 holes) for the plate,
  with M3 × 8 screws. Their four Ø6.6 holes to the extrusion have Ø13 × 2.5
  counterbores for an M6 head and a DIN 125 washer, which leaves 7.5 of
  plastic, so an M6 × 20 screw reaches about 6 into a slot-10 T-nut.
- The azimuth pulley's centre (Ø28.5 bore, four Ø9.5 notches on Ø39) follows the
  STHRB20 table from the seller; check it against the real holder before
  printing. Its four Ø6.6 holes on the 48 × 48 square are for the M6 screws.
  The altitude pulley has a Ø20.4 bore and four Ø5.5 holes on Ø39 instead, and
  no M6 holes. Six curved slots (16 wide, on R58) lighten the web.
- Not printed: anything that carries the telescope's weight in bending (bearing
  housings, shaft supports, the link between tube and shaft). Plastic creeps under
  constant load and the play would come back.
- Material: PETG or ASA. PLA softens in the sun and creeps.
- Every printed part must fit the 180 × 180 × 180 bed of a Bambu Lab A1 mini. The
  largest is the 250-tooth pulley: Ø159.2 pitch, Ø168 over the flanges, which
  leaves about 6 on each side (no room for a wide brim). The battery cradle
  (159 long) and the electronics box (173 tall, printed on its back) also fit.

## Base stability

- Feet: three levelling feet, 20 from each end of the T (in the model: 305 either
  side of the stem on the 650 crossbar, and 345 from the crossbar along the stem).
- Azimuth axis 95 from the crossbar's inner face (as in the model): about 11 cm of
  margin toward the crossbar and about 15.5 cm toward each of the two long sides of
  the support triangle. The axis is close to the triangle's centre (5 from it).
- The plate's brackets are held by T-nuts in the stem's slots, so the axis can be
  moved by sliding them along the stem.

## Transport

Three pieces:

| Piece | Joint | Size in the model |
| --- | --- | --- |
| Base (T with feet, plate, ring and azimuth pulley) | the shaft holder's M5 screws, through the pulley's notches | ≈ 65 × 38 × 12 cm |
| Mount head (L with bearings, shafts, motors, belts, electronics case, battery, clasp) | — | ≈ 77 × 49 × 17 cm |
| Telescope (tube) | the knob of the tube clasp | ≈ 90 × 15 × 17 cm |

- The bearings stay assembled, so the preload is kept. The azimuth shaft and its
  holder come off with the head.
- The azimuth pulley stays bolted to the base. Before lifting the head, slide the
  azimuth motor spacer toward the axis and lift the belt off the 250-tooth
  pulley; it stays on the motor pulley. The altitude belt keeps its tension.
  With the [belt tensioner](#belt-tensioner), pull its wedge and slide the carriage
  toward the motor instead; the spacer stays bolted.
- Re-assembly does not need to be precise: the star alignment at the start of each
  session absorbs small shifts.
- The battery travels on the head, so nothing has to be plugged in between the
  pieces except the hand unit.
- If the head is too tall for the car, the arm can be made removable by replacing the
  corner bracket's bolts with knob bolts.

## Parts list

Prices are rough estimates and were not checked against current listings.

| Part | Altitude | Azimuth | ≈ Price | Source |
| --- | --- | --- | --- | --- |
| Flange bearing UCFL204GP | 2 | 2 | not checked | Kramp |
| Bright steel rod Ø20 h9 (C45 or S235), 200 long, not hardened | 1 | 1 | — | — |
| Round-flange shaft holder STHRB20 (20 mm bore, set screws) | 2 | 1 | — | AliExpress |
| M8 bolts, DIN 9021 washers, 45-series T-nuts (bearings) | 4 | 4 | €5 per bag | — |
| Closed GT2 belt 610, 6 wide | 1 | 1 | — | existing |
| GT2 pulley 20 teeth, 5 bore | 1 | 1 | — | existing |
| NEMA 17 17HS4401S | 1 | 1 | — | existing |
| GT2 pulley 250 teeth, motor spacer (PETG) | 1 | 1 | filament | printed |
| Pulley ring (PETG) | – | 1 | filament | printed |
| NEMA 17 motor plate, 3 mm aluminium | 1 | 1 | — | existing (Motedis) |
| M3 heat-set inserts (Ø5 outside) and M3 × 8 screws (plate to spacer), M3 × 8 screws (motor to plate) | 3 + 4 | 3 + 4 | €5 | — |
| M6 × 20 screws (DIN 912), DIN 125 washers, slot-10 M6 T-nuts (spacer to L) | 4 | 4 | €4 | — |
| M5 × 20 screws, nuts and DIN 9021 washers, pulley to holder | 4 | – | €1 | — |
| M5 × 20 socket head screws, holder to plate (two with hammer-head T-nuts) | – | 4 | — | existing |
| M6 × 22 screws and DIN 125 washers, pulley and ring to plate | – | 4 | — | — |
| M5 × 20 screws cut to 16, holder to clasp plate | 4 | – | — | — |
| Retaining compound (Loctite 638 or 648), thread-locker | 1 | – | €10 | — |
| Aluminium plate 100 × 121 × 8 for the tube clasp | 1 | – | not checked | — |

The battery is listed in [architecture](architecture.md#power), the electronics in
its [parts list](architecture.md#parts-list).

## 3D model

[`3d/index.html`](3d/index.html) shows the redesigned mount: camera presets, a
see-through mode for the drilled holes, an exploded view, sliders for azimuth and
altitude, and a "pack for transport" layout with the size of each piece. Clicking a
part shows what it is and whether it is bought, printed or existing.

Geometry is simplified (profiles, bearings, shaft holders, pulleys, motors, belts,
battery, case and tube as basic shapes). Fasteners other than the bearing bolts are
not drawn, and neither are the motor cables.
