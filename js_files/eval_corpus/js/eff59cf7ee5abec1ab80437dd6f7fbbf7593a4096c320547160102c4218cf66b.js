
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Date.constructor = eval;
FuzzerInjectionPoint(2);
const v3 = Date.constructor;
FuzzerInjectionPoint(3);
try { v3("9e"); } catch (e) {}
FuzzerInjectionPoint(4);