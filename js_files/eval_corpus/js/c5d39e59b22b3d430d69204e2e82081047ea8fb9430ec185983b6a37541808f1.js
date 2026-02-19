
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [Symbol.replace];
FuzzerInjectionPoint(2);
try { v3.flatMap(Worker); } catch (e) {}
FuzzerInjectionPoint(3);