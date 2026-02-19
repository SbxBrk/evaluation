
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(1268);
FuzzerInjectionPoint(2);
v3[1225] = 255;
FuzzerInjectionPoint(3);
Uint8Array.from(v3);
FuzzerInjectionPoint(4);