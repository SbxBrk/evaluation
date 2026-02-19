
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(1073741824);
FuzzerInjectionPoint(2);
try { JSON.stringify(v2); } catch (e) {}
FuzzerInjectionPoint(3);