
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
    new Uint16Array(1073741824);
FuzzerInjectionPoint(9);
    v7.register(C4);
FuzzerInjectionPoint(10);
    function f12(a13, a14) {
FuzzerInjectionPoint(11);
        v7.unregister(a13);
FuzzerInjectionPoint(12);
        return 1073741824;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v18 = {

        valueOf(a17) {
FuzzerInjectionPoint(16);
            return 1073741824;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    return v18;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v19 = f2(f2);
FuzzerInjectionPoint(22);
function F20(a22, a23, a24) {
FuzzerInjectionPoint(23);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
new F20(F0, f2, v19);
FuzzerInjectionPoint(26);
gc();