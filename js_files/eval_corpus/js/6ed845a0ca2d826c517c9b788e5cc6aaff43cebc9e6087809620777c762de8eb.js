
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc({ execution: "async", type: "minor" }).then(gc);

const t0 = this.WebAssembly.Suspending;

const v10 = new t0(Uint8ClampedArray);

v10.constructor;