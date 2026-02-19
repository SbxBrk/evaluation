
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    let v4 = 0;
FuzzerInjectionPoint(4);
    v4++;
FuzzerInjectionPoint(5);
    const v7 = constructor(F0, v4, a3);
FuzzerInjectionPoint(6);
    const v8 = v7.Realm;
FuzzerInjectionPoint(7);
    v8.createAllowCrossRealmAccess(v7, F0, this);
FuzzerInjectionPoint(8);
    try { v8.dispose(v4); } catch (e) {}
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F0(F0, F0);
FuzzerInjectionPoint(11);
new F0();
FuzzerInjectionPoint(12);