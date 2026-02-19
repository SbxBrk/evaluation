
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    class C6 {

    }
FuzzerInjectionPoint(7);
    const v8 = new FinalizationRegistry(Float32Array);
FuzzerInjectionPoint(8);
    v8.register(C6);
FuzzerInjectionPoint(9);
    const v12 = {

        valueOf(a11) {
FuzzerInjectionPoint(11);
            return v8;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v12;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v13 = f4();
FuzzerInjectionPoint(17);
function F14(a16, a17, a18) {
FuzzerInjectionPoint(18);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
new F14(F2, 128, v13);
FuzzerInjectionPoint(21);
gc();
FuzzerInjectionPoint(22);
gc();