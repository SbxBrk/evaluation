
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array();
FuzzerInjectionPoint(2);
v2.toString = Symbol;
FuzzerInjectionPoint(3);
try { parseInt(BigUint64Array, v2); } catch (e) {}
FuzzerInjectionPoint(4);