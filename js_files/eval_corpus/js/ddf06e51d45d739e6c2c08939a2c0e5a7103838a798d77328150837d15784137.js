
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(1840);
FuzzerInjectionPoint(2);
const v4 = new Uint8Array(510);
FuzzerInjectionPoint(3);
v2.join(v4).normalize();
FuzzerInjectionPoint(4);