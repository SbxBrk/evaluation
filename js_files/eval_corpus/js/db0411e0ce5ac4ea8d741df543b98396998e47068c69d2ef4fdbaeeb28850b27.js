
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(constructor).Realm;
FuzzerInjectionPoint(2);
v2.shared = v2;
FuzzerInjectionPoint(3);
v2.shared;
FuzzerInjectionPoint(4);