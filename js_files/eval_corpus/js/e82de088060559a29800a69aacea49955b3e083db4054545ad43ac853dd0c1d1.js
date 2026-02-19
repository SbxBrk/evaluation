
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v4 = constructor().Realm;
FuzzerInjectionPoint(4);
v4.createAllowCrossRealmAccess(constructor, v0);
FuzzerInjectionPoint(5);
v4.dispose(v0);
FuzzerInjectionPoint(6);