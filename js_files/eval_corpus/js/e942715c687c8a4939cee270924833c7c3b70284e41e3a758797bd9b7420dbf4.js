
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
    v7.register(C4);
FuzzerInjectionPoint(9);
    function f9(a10, a11) {
FuzzerInjectionPoint(10);
        v7.unregister();
FuzzerInjectionPoint(11);
        return a11;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v15 = {

        valueOf(a14) {
FuzzerInjectionPoint(15);
            return a14;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return v15;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v16 = f2();
FuzzerInjectionPoint(21);
const v17 = f2();
FuzzerInjectionPoint(22);
function F18(a20, a21, a22) {
FuzzerInjectionPoint(23);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
new F18(F0, v16, v17);
FuzzerInjectionPoint(26);
gc();