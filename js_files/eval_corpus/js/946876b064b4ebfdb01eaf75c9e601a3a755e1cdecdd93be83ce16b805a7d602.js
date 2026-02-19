
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
v0.concat(v0, v0, v0, v0, v0).concat();
FuzzerInjectionPoint(3);