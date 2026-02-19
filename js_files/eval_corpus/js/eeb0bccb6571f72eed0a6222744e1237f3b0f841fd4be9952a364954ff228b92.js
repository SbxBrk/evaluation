
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(16);
FuzzerInjectionPoint(2);
const v4 = Date.UTC;
FuzzerInjectionPoint(3);
try { v4.apply(16, v2); } catch (e) {}
FuzzerInjectionPoint(4);