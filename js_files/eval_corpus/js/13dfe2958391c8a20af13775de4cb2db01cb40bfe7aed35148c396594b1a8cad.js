
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(-65537).Realm;
FuzzerInjectionPoint(2);
try { v3.dispose(-65537); } catch (e) {}
FuzzerInjectionPoint(3);