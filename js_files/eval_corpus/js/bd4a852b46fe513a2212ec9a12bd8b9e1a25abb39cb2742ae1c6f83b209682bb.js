
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(1);
FuzzerInjectionPoint(2);
v3[0] = v3;
FuzzerInjectionPoint(3);
Uint8Array.from("3775");
FuzzerInjectionPoint(4);