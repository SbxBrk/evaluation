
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
    v8.register(C5, -256, Date);
FuzzerInjectionPoint(9);
    function f10(a11, a12) {
FuzzerInjectionPoint(10);
        v8.unregister(-256);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v16 = {

        valueOf(a15) {
FuzzerInjectionPoint(14);
            return f10;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return v16;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v17 = f2(f2);
FuzzerInjectionPoint(20);
const v18 = f2();
FuzzerInjectionPoint(21);
function F19(a21, a22, a23) {
FuzzerInjectionPoint(22);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
new F19(F0, v17, v18);
FuzzerInjectionPoint(25);
gc();
FuzzerInjectionPoint(26);
new Uint16Array(1073741824);