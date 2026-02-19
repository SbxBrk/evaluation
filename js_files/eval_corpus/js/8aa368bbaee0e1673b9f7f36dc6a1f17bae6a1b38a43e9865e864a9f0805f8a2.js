
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [4294967295,-2147483648,65536,374533197,1024,274651526,1381667316,2];
FuzzerInjectionPoint(2);
v1[297] = -571.8939672710521;
FuzzerInjectionPoint(3);
v1.indexOf(-571.8939672710521, v1);
FuzzerInjectionPoint(4);