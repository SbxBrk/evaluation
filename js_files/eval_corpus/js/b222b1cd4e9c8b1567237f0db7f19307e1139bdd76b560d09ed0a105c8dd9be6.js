
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array();
FuzzerInjectionPoint(2);
try { v2.toSorted(-9007199254740990n); } catch (e) {}
FuzzerInjectionPoint(3);