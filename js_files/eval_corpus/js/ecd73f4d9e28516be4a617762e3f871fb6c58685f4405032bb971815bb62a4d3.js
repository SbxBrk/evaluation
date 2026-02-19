
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Date.bind(Date, Date, Date, Date, Date);
FuzzerInjectionPoint(2);
function F2() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4(a5) {
FuzzerInjectionPoint(6);
    class C6 {

    }
FuzzerInjectionPoint(8);
    const v8 = new FinalizationRegistry(v1);
FuzzerInjectionPoint(9);
    v8.register(C6);
FuzzerInjectionPoint(10);
    function f10(a11, a12) {
FuzzerInjectionPoint(11);
        v8.unregister();
FuzzerInjectionPoint(12);
        return FinalizationRegistry;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v16 = {

        valueOf(a15) {
FuzzerInjectionPoint(16);
            return a15;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    return v16;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v17 = f4(Date);
FuzzerInjectionPoint(22);
function F18(a20, a21, a22) {
FuzzerInjectionPoint(23);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
new F18(F2, f4, v17);
FuzzerInjectionPoint(26);
gc();