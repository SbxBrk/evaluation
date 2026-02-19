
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
    v8.register(C5, -2147483647);
FuzzerInjectionPoint(9);
    function f10(a11, a12) {
FuzzerInjectionPoint(10);
        v8.unregister(a11);
FuzzerInjectionPoint(11);
        return FinalizationRegistry;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v16 = {

        valueOf(a15) {
FuzzerInjectionPoint(15);
            return this;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return v16;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v17 = f2();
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