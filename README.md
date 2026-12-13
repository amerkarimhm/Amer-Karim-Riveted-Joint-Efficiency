# Amer Karim — Riveted Joint Efficiency (كفاءة وصلة البرشام)

An Arabic machine-design page: how much strength a riveted lap joint keeps compared with the solid plate, worked out for the three ways it can fail, and which of the three governs. Welding Heat Input covers a welded seam; the riveted joint and its hole were the gap.

Live page: https://amerkarimhm.github.io/Amer-Karim-Riveted-Joint-Efficiency/

## What it does

**Card 1 — tearing between the rivets.** Across one pitch p the plate loses the hole d,

    η = (p − d)/p

A 20 mm hole on a 50 mm pitch keeps 60 per cent of the plate.

**Card 2 — shearing the rivet.** The rivet resists on its own section while the solid plate resists on the pitch by the thickness,

    η = (π d²/4) τ / (p t σ)

The defaults, 20 mm, 10 mm plate, 80 MPa of shear and 120 MPa of plate, give 25 132.7 N against 60 000 N, so 41.89 per cent.

**Card 3 — crushing, and the governing mode.** The rivet crushes the plate over d × t,

    η = d σ_c / (p σ)

which is 53.33 per cent here, so the joint is limited by rivet shear at 41.89 per cent. The page reports all three efficiencies and names the weakest.

## Refusals (all in Arabic)

- A hole diameter equal to or larger than the pitch.
- A pitch, a hole, a thickness, a shear stress, a crushing stress or a plate stress of zero or less.
- Anything that is not a number.

## Limits

- One rivet per pitch, single shear, lap joint. A double-strap butt joint has two shear planes, and a chain or zigzag riveting pattern changes the tearing section; the page does not model either.
- Static strength only. No fatigue, no slip, no friction between the plates carrying load, and no allowance for a rivet that does not fill its hole.
- The stresses are inputs. The page does not look up an allowable stress for a given steel, and it does not apply a factor of safety.
- No edge distance and no bearing check on the plate behind the rivet; those are separate checks the page leaves out.
- An efficiency above 100 per cent means that mode is stronger than the solid plate and so cannot be the one that fails; the page prints it as it comes out and names the weakest mode, which is the answer that matters.
- Efficiency is a strength ratio, not a weight ratio. The page does not weigh the joint or compare riveting with welding on cost.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.