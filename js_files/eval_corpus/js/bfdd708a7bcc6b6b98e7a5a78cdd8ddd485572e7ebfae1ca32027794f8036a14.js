
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Set.bind(Set, Set, Set, Set);
FuzzerInjectionPoint(2);
const v2 = v1.constructor;
FuzzerInjectionPoint(3);
try { v2(v1); } catch (e) {}
FuzzerInjectionPoint(4);