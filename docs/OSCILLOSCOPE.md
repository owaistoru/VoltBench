# Lab 1 oscilloscope in v5.1.0

Select **Lab 1 → Scope**, or **Open oscilloscope** in Task. The Scope tab is available for OC, SC, resistive-load and RL-load experiments. Finish the wiring with power off, close the simulated breaker at zero variac, and raise the supply slowly. Primary probes correspond to W1's AC voltage/current inputs; secondary probes correspond to W2's inputs, following their actual connections.

At rated OC voltage, the primary current is peaked and contains odd harmonics. At the reduced voltage needed for rated SC current, the nonlinear excitation is small and the current is nearly sinusoidal. Secondary current through a linear load is reconstructed sinusoidally. Incorrect or missing probe connections affect the readings; power off produces flat traces. A voltage signal can remain visible with an open current path.

## Controls and exports

- Timebase: 0.5, 1, 2, 5 or 10 ms/div, across ten divisions.
- Independent voltage/current scales, with automatic ranging and a clipping notice for insufficient manual ranges.
- Voltage rising-through-zero reference for a stable steady-state display.
- Freeze holds the displayed operating point while the rest of the bench continues running. Run returns to live readings. Switching experiments resets a frozen capture; the probe selector is disabled while frozen.
- CSV exports 1000 evenly spaced samples with `t_ms,voltage_V,current_A` columns. SVG exports the graph, scales and legend without external assets. Both work offline.

The displayed RMS, real power, THD and crest factor refer to a complete period, independently of the chosen display window.

## Nonlinear waveform model

The circuit solver retains the v5.0 steady-state AC/DC network. The scope reconstructs AC waveforms from its complex voltage/current readings and a deliberately synthetic magnetization characteristic; it does not solve a fully coupled nonlinear time-domain network.

For sinusoidal voltage, integrating voltage gives a sinusoidal flux shifted by 90 degrees. Use a positive linear-plus-seventh-power excitation law:

`i_m proportional to 0.2 q + 0.8 q^7`, with `q = r sin(theta)` and `r = V_core / 120 V`.

The coefficients illustrate saturation, rather than fitting a student's waveform or a measured material curve. They give a monotonic flux/current law with a lower incremental inductance near the flux peaks. Dividing out the common flux amplitude leaves the shape `0.2 sin(theta) + 0.8 r^6 sin(theta)^7`.

The identity `sin(theta)^7 = [35 sin(theta) - 21 sin(3 theta) + 7 sin(5 theta) - sin(7 theta)] / 64` gives the fundamental, third, fifth and seventh harmonic coefficients. Thus distortion grows with core voltage and falls rapidly at the low SC voltage; it is not selected just from the experiment's name.

The nonlinear share of reactive current is estimated from the magnetizing branch `V_core / X_m`. Load/leakage reactive current retains a sinusoidal contribution. The reactive mixture is normalized to its target RMS, while active current remains `P / V` in phase with the voltage. Orthogonality of the harmonic components makes the reconstructed total RMS current and mean real power agree with the AC meters.

This normalization redistributes non-active current between the fundamental and odd harmonics. It does not feed harmonic currents back into the nodal solution, predict harmonic supply-voltage drops or recalibrate the transformer parameters. A case around 120 V OC can show roughly 36% current THD, but that is a model output, not a claimed measurement of a particular bench.

## Verification and limits

Tests independently integrate waveform samples and check target voltage/current RMS, mean power, zero DC, half-wave symmetry and absence of even harmonics. They also check increasing OC distortion with voltage, nearly sinusoidal SC/secondary currents, live meter consistency, controls, freeze and offline downloads in Chromium and Firefox. The full pre-existing test suite is retained.

The model represents periodic steady state. It does not predict energization inrush, remanence, hysteresis loops, eddy-current frequency dependence, physical probe/scope errors, or individual hardware calibration. It supports the discussion of waveform shape; physical oscilloscope measurements remain part of the laboratory.

Background physics: [EPRI's harmonics overview](https://restservice.epri.com/publicdownload/000000000001017107/0/Product) discusses nonlinear magnetic excitation and odd current harmonics; [Engineering LibreTexts](https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electro-Optics/Electromagnetic_Field_Theory%3A_A_Problem_Solving_Approach_%28Zahn%29/06%3A_Electromagnetic_Induction/6.02%3A_Faraday%27s_Law_for_Moving_Media) explains deriving nonlinear excitation current from flux and Faraday's law. No figures, tables or text excerpts from those sources are redistributed.
