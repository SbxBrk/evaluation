
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    class C4 {

    }
FuzzerInjectionPoint(7);
    const v6 = new FinalizationRegistry(F0);
FuzzerInjectionPoint(8);
    v6.register(C4);
FuzzerInjectionPoint(9);
    function f8(a9, a10) {
FuzzerInjectionPoint(10);
        v6.unregister(a10);
FuzzerInjectionPoint(11);
        return a3;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v14 = {

        valueOf(a13) {
FuzzerInjectionPoint(15);
            return a3;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return v14;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f2(F0, f2, f2(F0));
FuzzerInjectionPoint(21);
gc();