
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(17601);
FuzzerInjectionPoint(2);
try { v2.some(Array, Array); } catch (e) {}
FuzzerInjectionPoint(3);
new Int8Array(1347059901);
FuzzerInjectionPoint(4);
Array(30321);
FuzzerInjectionPoint(5);