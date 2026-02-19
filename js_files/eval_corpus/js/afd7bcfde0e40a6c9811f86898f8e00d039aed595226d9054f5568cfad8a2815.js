
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array();
FuzzerInjectionPoint(2);
try { v3.copyWithin("12", 30189n); } catch (e) {}
FuzzerInjectionPoint(3);