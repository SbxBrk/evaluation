
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(121);
FuzzerInjectionPoint(2);
const v3 = v2[97];
FuzzerInjectionPoint(3);
const v5 = new WeakSet();
FuzzerInjectionPoint(4);
try { v5.add(v3); } catch (e) {}
FuzzerInjectionPoint(5);