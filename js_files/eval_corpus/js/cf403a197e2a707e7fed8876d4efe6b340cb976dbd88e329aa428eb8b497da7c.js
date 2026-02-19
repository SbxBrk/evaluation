
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Realm;
FuzzerInjectionPoint(2);
try { v4.eval(0, 512); } catch (e) {}
FuzzerInjectionPoint(3);