
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(158);
FuzzerInjectionPoint(2);
v3.includes(1.088642883702112e+308);
FuzzerInjectionPoint(3);