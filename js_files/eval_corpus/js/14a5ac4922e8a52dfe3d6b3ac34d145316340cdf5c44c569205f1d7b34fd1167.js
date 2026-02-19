
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigInt64Array(60);
FuzzerInjectionPoint(2);
v3.notation = BigInt64Array;
FuzzerInjectionPoint(3);
try { v3.toLocaleString(3, v3); } catch (e) {}
FuzzerInjectionPoint(4);