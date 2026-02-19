
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor();
FuzzerInjectionPoint(2);
const v5 = v4.Realm;
FuzzerInjectionPoint(3);
v5.createAllowCrossRealmAccess(v4, v5, v5, constructor, v5, 29, 220);
FuzzerInjectionPoint(4);
constructor().performance.measureMemory();
FuzzerInjectionPoint(5);