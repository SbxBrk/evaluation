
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
    const v7 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(8);
    v7.register(C4, v7);
FuzzerInjectionPoint(9);
    function f9(a10, a11) {
FuzzerInjectionPoint(10);
        return v7.unregister(a11);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v15 = {

        valueOf(a14) {
FuzzerInjectionPoint(14);
            return this;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return v15;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v16 = f2();
FuzzerInjectionPoint(20);
function F17(a19, a20, a21) {
FuzzerInjectionPoint(21);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
new F17(F0, f2, v16);
FuzzerInjectionPoint(24);
gc();