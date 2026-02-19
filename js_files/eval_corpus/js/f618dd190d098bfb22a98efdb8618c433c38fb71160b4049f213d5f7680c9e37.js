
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
    v12.valueOf().register(C6);
FuzzerInjectionPoint(15);
    return v12;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v15 = f4(F2);
FuzzerInjectionPoint(18);
function F16(a18, a19, a20) {
FuzzerInjectionPoint(19);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new F16(F2, 128, v15);
FuzzerInjectionPoint(22);
gc();