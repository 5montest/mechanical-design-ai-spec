# Design Review Report: Pneumatic Servo Valve for Quadruped Actuator

## Summary

This review uses `case-studies/pneumatic-servo-valve-quadruped.normalized.yaml`.

The design intent is clear and useful: a low-cost, RC-servo-driven 5-port 3-position closed-center pneumatic servo valve for Maker/education use and quadruped robot leg experiments. The strongest review value is that the structured spec exposes a likely mismatch between target flow and target cylinder speed, plus several unresolved definitions that must be fixed before performance claims can be trusted.

## Critical Findings

### F-001: Target flow may not support the target cylinder speed

- Severity: Critical
- Evidence: The source specifies cylinder bore 23 mm, target speed 50 mm/s, and target flow 0.4 L/min.
- Check: Piston area is about 415 mm2. At 50 mm/s, required cylinder-volume flow is about 1.25 L/min on the full-bore side.
- Impact: If 0.4 L/min is the actual available flow at the cylinder, the target speed is likely not reachable. If 0.4 L/min is a standard-flow value, the gap may be larger depending on pressure definition.
- Recommended action: Define the flow basis, then recalculate required flow for extend and retract directions, including rod diameter and pressure conditions.

## Major Findings

### F-002: Flow units and pressure basis are ambiguous

- Severity: Major
- Evidence: `target_flow_l_min: 0.4` and `supply_pressure_mpa: 0.3` are present, but the spec does not say whether flow is actual L/min, NL/min, SLPM, ANR, or sensor-specific display flow. It also does not state gauge pressure or absolute pressure.
- Impact: Flow sensor selection, valve sizing, and test results can be misread.
- Recommended action: Add explicit unit policy for pneumatic flow and pressure. Record sensor display basis in every flow test.

### F-003: Leakage acceptance is not quantitative

- Severity: Major
- Evidence: `acceptable_leakage: small_but_not_zero`.
- Impact: The closed-center valve cannot be evaluated for position holding without a numeric leakage or drift criterion.
- Recommended action: Define one or more acceptance metrics such as leakage L/min, pressure drop MPa/min, or cylinder drift mm/min.

### F-004: Servo angle is being treated as valve opening without spool position feedback

- Severity: Major
- Evidence: Feedback includes cylinder position, optional flow, and optional pressure, but no spool position sensor.
- Impact: Link backlash, servo horn compliance, O-ring friction, and stiction can break the relationship between commanded servo angle and actual valve opening.
- Recommended action: Add a spool position sensor or make bidirectional flow-characteristic measurement mandatory for LUT compensation.

### F-005: O-ring friction may exceed the practical capability of an RC servo

- Severity: Major
- Evidence: The source identifies O-ring friction, stick-slip, deadband, and surface finish as expected issues, but no servo torque or sliding force requirement is specified.
- Impact: The valve may not move repeatably near neutral, especially where fine control is needed.
- Recommended action: Measure spool sliding force with and without pressure, grease, and O-rings. Convert the worst-case force through the linkage geometry into servo torque.

### F-006: SLA resin body is a plausible prototype path, but not yet validated for wear and sealing

- Severity: Major
- Evidence: SLA 3D printing is listed as a body candidate, while the source also identifies wear, leakage, and surface finish as concerns.
- Impact: The valve may work initially but drift quickly as wear changes clearance and leakage.
- Recommended action: Add post-cycle leakage and sliding-force tests. Consider a metal sleeve for the spool bore.

### F-007: Safety controls are not strict enough for a test procedure

- Severity: Major
- Evidence: Relief valve is marked as recommended, not required.
- Impact: Even at 0.3 MPa, stored pneumatic energy and part fracture can create test hazards.
- Recommended action: Make regulator, pressure gauge, relief valve, and shielded first-pressure test mandatory for the case study test plan.

## Minor Findings

### F-008: Functional requirements are clear but not all measurable

- Severity: Minor
- Evidence: Direction control, proportional flow control, closed center, and low-cost reproducibility are stated, but measurable pass/fail thresholds are incomplete.
- Recommended action: Convert each functional item into at least one testable acceptance criterion.

### F-009: Manufacturing limits are named but not quantified

- Severity: Minor
- Evidence: Avoiding high-precision grinding is a good constraint, but allowable roundness, bore roughness, and clearance are not defined.
- Recommended action: Add first-pass measurable targets after the first prototype is inspected.

## Missing Information

- Cylinder rod diameter
- Load on the quadruped leg actuator
- Tube inner diameter and tube length
- Flow unit basis: actual L/min, standard L/min, ANR, SLPM, or sensor display unit
- Pressure basis: gauge or absolute
- RC servo model, torque, speed, backlash, and stall current
- Linkage ratio from servo angle to spool displacement
- Spool/bore clearance and O-ring groove dimensions
- Allowable leakage as a numeric limit
- Relief valve setting and required test safety setup

## Open Questions

- Is `0.4 L/min` a target measured at the valve output under test pressure, or a standard-flow value?
- What speed is required in extend and retract directions separately?
- What cylinder rod diameter should be used for retract-side calculations?
- What leakage level still allows acceptable leg position holding?
- Should the prototype include a spool position sensor in v0.1, or rely on measured flow LUTs?
- What is the minimum acceptable life before leakage or friction must be rechecked?

## Suggested Tests

- Flow characteristic test from 60 deg to 120 deg in 1 deg steps, measured in both opening directions.
- Leakage test at neutral position, recording leakage L/min, pressure drop MPa/min, and cylinder drift mm/min.
- Cylinder response test using step, sine, and triangle commands while logging command angle, cylinder position, pressure, and flow.
- Spool friction test with O-ring, grease, pressure, and alignment variations.
- Servo current and temperature test near neutral and during repeated small commands.
- Post-cycle body wear and leakage test for SLA body and metal-sleeve variants.

## Suggested Next Actions

1. Define pneumatic flow and pressure unit policy in the spec.
2. Recalculate required flow for the 23 mm bore, 45 mm stroke, 50 mm/s target using both actual and standard-flow conventions.
3. Add rod diameter, load, tube length, and tube inner diameter to `open_questions`.
4. Run flow and leakage tests before investing in PID tuning.
5. Decide whether a spool position sensor is required or whether bidirectional flow LUT measurement is enough for the first prototype.
