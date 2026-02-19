
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(58);
FuzzerInjectionPoint(2);
v3.indexOf(1.5376952451709088e+308);
FuzzerInjectionPoint(3);