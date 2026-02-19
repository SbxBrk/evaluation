
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v8 = {

        [16](a4, a5, a6, a7) {
FuzzerInjectionPoint(4);
        },

        [1073741824]: 1073741824,

    };
FuzzerInjectionPoint(7);
    return v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = f0();
FuzzerInjectionPoint(10);
function f10(a11, a12) {
FuzzerInjectionPoint(11);
    return { 6: a12, 65536: a11, ...a11, 2: f0 };
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f10(f10(v9));