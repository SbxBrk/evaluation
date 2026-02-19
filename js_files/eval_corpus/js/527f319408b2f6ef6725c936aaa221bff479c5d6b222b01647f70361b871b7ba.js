
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v10 = {

        9: -62202n,

        b: a3,

        p(a7, a8, a9) {
FuzzerInjectionPoint(6);
            return a8;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return -62202n;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2(-2147483647, f2(-2147483647), -62202n);