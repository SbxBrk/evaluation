
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(2);
    const v16 = {

        g: a9,

        get b() {
FuzzerInjectionPoint(5);
            return a8;
FuzzerInjectionPoint(6);
        },

        f: -1,

        [a9](a13, a14, a15) {
FuzzerInjectionPoint(9);
        },

        [a7]: 0.12710587166143217,

    };
FuzzerInjectionPoint(12);
    return v16;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v17 = f6(f6, -1, -3.411894868854257);
FuzzerInjectionPoint(15);
const v20 = { ...v17 };
FuzzerInjectionPoint(16);
Math.cosh(Math);