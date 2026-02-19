
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-4294967297,450112239,16,-40772,1956236992,256];
FuzzerInjectionPoint(2);
v1.length &&= 7;
FuzzerInjectionPoint(3);
Uint8Array.from(v1);
FuzzerInjectionPoint(4);