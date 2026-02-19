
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
    const v7 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(8);
    const v8 = v7.register(C5);
FuzzerInjectionPoint(9);
    function f9(a10, a11) {
FuzzerInjectionPoint(10);
        v7.unregister();
FuzzerInjectionPoint(11);
        return v8;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v15 = {

        valueOf(a14) {
FuzzerInjectionPoint(15);
            return f2;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return v15;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v17 = new f2(F0, f2, f2(f2));
FuzzerInjectionPoint(21);
v17.constructor;
FuzzerInjectionPoint(22);
gc();
FuzzerInjectionPoint(23);
gc();