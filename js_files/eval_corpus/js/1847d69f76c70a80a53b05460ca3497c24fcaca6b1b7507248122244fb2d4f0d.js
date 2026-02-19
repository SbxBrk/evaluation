
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v3 = constructor();
FuzzerInjectionPoint(4);
const v4 = v3.Realm;
FuzzerInjectionPoint(5);
v4.createAllowCrossRealmAccess();
FuzzerInjectionPoint(6);
v4.dispose(v0);
FuzzerInjectionPoint(7);
constructor(v3).performance.measureMemory();
FuzzerInjectionPoint(8);