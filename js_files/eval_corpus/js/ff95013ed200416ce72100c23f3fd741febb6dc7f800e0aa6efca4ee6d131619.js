
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(510);
FuzzerInjectionPoint(2);
v2.join(v2).normalize();
FuzzerInjectionPoint(3);