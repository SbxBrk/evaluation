
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();
FuzzerInjectionPoint(2);
const v3 = v2.Realm;
FuzzerInjectionPoint(3);
try { v3.eval(0, v2); } catch (e) {}
FuzzerInjectionPoint(4);