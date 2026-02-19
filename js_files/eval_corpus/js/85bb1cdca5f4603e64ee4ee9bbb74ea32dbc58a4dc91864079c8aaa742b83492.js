
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(257);
FuzzerInjectionPoint(2);
const v4 = new Date();
FuzzerInjectionPoint(3);
v2.includes(v4.setFullYear());
FuzzerInjectionPoint(4);