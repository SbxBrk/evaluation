
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new BigInt64Array(60);
FuzzerInjectionPoint(2);
v4.currency = "R0s";
FuzzerInjectionPoint(3);
try { v4.toLocaleString(3, v4); } catch (e) {}
FuzzerInjectionPoint(4);