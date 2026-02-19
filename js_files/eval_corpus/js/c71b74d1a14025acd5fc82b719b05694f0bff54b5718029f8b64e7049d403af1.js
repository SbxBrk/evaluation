
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(57534);
FuzzerInjectionPoint(2);
v3.c = v3;
FuzzerInjectionPoint(3);
v3.fill(Uint8ClampedArray);
FuzzerInjectionPoint(4);
JSON.stringify(v3);
FuzzerInjectionPoint(5);