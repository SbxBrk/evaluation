
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = constructor(F0, constructor, this);
FuzzerInjectionPoint(4);
    const v5 = v4.Realm;
FuzzerInjectionPoint(5);
    v5.createAllowCrossRealmAccess(v4, F0, v5, v5, a2);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);