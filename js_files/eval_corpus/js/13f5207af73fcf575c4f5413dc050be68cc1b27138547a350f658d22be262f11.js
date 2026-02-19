
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(255);
FuzzerInjectionPoint(2);
const v4 = ({}).constructor;
FuzzerInjectionPoint(3);
try { v4.freeze(v2); } catch (e) {}
FuzzerInjectionPoint(4);