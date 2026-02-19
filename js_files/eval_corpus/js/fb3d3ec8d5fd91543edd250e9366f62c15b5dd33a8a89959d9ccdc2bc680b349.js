
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(451);
FuzzerInjectionPoint(2);
const v3 = v2[76];
FuzzerInjectionPoint(3);
try { v2.lastIndexOf(451, v3); } catch (e) {}
FuzzerInjectionPoint(4);