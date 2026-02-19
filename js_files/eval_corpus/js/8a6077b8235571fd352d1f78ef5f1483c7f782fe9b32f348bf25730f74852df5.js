
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [Symbol.replace];
FuzzerInjectionPoint(2);
try { v2.toString(); } catch (e) {}
FuzzerInjectionPoint(3);