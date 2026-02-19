
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float64Array(3393);
FuzzerInjectionPoint(2);
this.console.trace.apply(Int8Array, v3);
FuzzerInjectionPoint(3);