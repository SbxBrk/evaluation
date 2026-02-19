
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v3 = constructor();
FuzzerInjectionPoint(4);
for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
    for (const v6 in this) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = v3.Realm;
FuzzerInjectionPoint(9);
v7.createAllowCrossRealmAccess(constructor);
FuzzerInjectionPoint(10);
v7.dispose(v0);
FuzzerInjectionPoint(11);