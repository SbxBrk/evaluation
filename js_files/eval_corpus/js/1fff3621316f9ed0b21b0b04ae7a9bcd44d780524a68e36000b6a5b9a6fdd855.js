
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(1401);
FuzzerInjectionPoint(2);
try { BigInt.asIntN(Int16Array, v2); } catch (e) {}
FuzzerInjectionPoint(3);