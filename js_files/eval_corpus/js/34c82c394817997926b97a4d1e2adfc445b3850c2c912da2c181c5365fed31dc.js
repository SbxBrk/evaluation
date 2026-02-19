
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc({ execution: "async" });

const t0 = this.WebAssembly.Suspending;

const v8 = new t0(Uint8ClampedArray);

try { v8.constructor(); } catch (e) {}