
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(1849247176);
FuzzerInjectionPoint(2);
try { v2.sort(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(3);