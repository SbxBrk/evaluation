
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array();
FuzzerInjectionPoint(2);
const v3 = v2.buffer;
FuzzerInjectionPoint(3);
try { v3.slice(-1981952911n); } catch (e) {}
FuzzerInjectionPoint(4);