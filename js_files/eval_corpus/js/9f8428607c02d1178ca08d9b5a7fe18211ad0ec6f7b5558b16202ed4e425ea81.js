
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    class C3 {

    }
FuzzerInjectionPoint(4);
    const v5 = new FinalizationRegistry(Float32Array);
FuzzerInjectionPoint(5);
    v5.register(C3);
FuzzerInjectionPoint(6);
    const v9 = {

        valueOf(a8) {
FuzzerInjectionPoint(8);
            return v5;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return v9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v10 = f1(Float32Array);
FuzzerInjectionPoint(14);
gc();
FuzzerInjectionPoint(15);
function F13(a15, a16) {
FuzzerInjectionPoint(16);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
    new Uint8Array(1073741823);
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new F13(v10);