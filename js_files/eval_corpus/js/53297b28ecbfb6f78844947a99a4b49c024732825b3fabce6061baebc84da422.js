
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    class C7 {

    }
FuzzerInjectionPoint(7);
    const v9 = new FinalizationRegistry(Float32Array);
FuzzerInjectionPoint(8);
    v9.register(C7, a6);
FuzzerInjectionPoint(9);
    const v13 = {

        valueOf(a12) {
FuzzerInjectionPoint(11);
            return v9;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v13;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v14 = f5("number");
FuzzerInjectionPoint(17);
function F15(a17, a18, a19) {
FuzzerInjectionPoint(18);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
new F15(F3, 6, v14);
FuzzerInjectionPoint(21);
gc();