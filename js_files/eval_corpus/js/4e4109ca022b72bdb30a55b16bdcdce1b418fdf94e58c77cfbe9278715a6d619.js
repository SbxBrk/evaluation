
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        new F0();
FuzzerInjectionPoint(5);
    } catch(e7) {
FuzzerInjectionPoint(6);
        function F8(a10, a11) {
FuzzerInjectionPoint(7);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
            constructor().Realm.createAllowCrossRealmAccess();
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        new F8(F8, e7);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F0(F0, F0, F0, F0);
FuzzerInjectionPoint(14);