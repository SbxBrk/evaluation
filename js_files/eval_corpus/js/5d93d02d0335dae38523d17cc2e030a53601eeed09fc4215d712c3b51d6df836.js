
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
    v7.register(C4);
FuzzerInjectionPoint(10);
    function f10(a11, a12) {
FuzzerInjectionPoint(11);
        return v7.unregister(f2);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v16 = {

        valueOf(a15) {
FuzzerInjectionPoint(15);
            return a15;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return v16;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v17 = f2(F0);
FuzzerInjectionPoint(21);
function F18(a20, a21, a22) {
FuzzerInjectionPoint(22);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
new F18(F0, f2, v17);
FuzzerInjectionPoint(25);
gc();