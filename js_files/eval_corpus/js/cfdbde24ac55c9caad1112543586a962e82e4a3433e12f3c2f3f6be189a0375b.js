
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
    v9.register(C7);
FuzzerInjectionPoint(9);
    const v13 = {

        valueOf(a12) {
FuzzerInjectionPoint(11);
            return v9;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v13.valueOf(Float32Array, FinalizationRegistry).register(C7);
FuzzerInjectionPoint(15);
    return v13;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v16 = f5();
FuzzerInjectionPoint(18);
const v17 = f5("jlwAT");
FuzzerInjectionPoint(19);
function F18(a20, a21, a22) {
FuzzerInjectionPoint(20);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
    try { a22(a20, "jlwAT", v16); } catch (e) {}
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
new F18(F3, 128, v17);
FuzzerInjectionPoint(24);
gc();