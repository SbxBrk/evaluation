
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(2636);
FuzzerInjectionPoint(2);
const v3 = v2[9];
FuzzerInjectionPoint(3);
const v6 = new Int8Array(255);
FuzzerInjectionPoint(4);
v6.includes(v3);
FuzzerInjectionPoint(5);