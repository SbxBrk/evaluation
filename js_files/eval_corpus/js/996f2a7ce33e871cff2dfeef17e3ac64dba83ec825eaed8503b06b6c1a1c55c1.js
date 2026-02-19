
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(91);
FuzzerInjectionPoint(2);
this.WebAssembly.validate(v2);
FuzzerInjectionPoint(3);