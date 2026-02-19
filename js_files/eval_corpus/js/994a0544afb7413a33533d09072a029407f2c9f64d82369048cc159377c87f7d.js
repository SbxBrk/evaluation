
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
    class C5 {

    }
FuzzerInjectionPoint(7);
    const v8 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(8);
    v8.register(C5, -256, C5);
FuzzerInjectionPoint(9);
    function f10(a11, a12) {
FuzzerInjectionPoint(10);
        v8.unregister();
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v16 = {

        valueOf(a15) {
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    return v16;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v17 = f2();
FuzzerInjectionPoint(19);
function F18(a20, a21, a22) {
FuzzerInjectionPoint(20);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
new F18(F0, f2, v17);
FuzzerInjectionPoint(23);
gc();