
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = {

        set g(a6) {
FuzzerInjectionPoint(4);
        },

        h: a3,

        b: a4,

    };
FuzzerInjectionPoint(8);
    return a4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2(-8572, -8572);
FuzzerInjectionPoint(11);
f2(-8572);
FuzzerInjectionPoint(12);
f2(-1645931707);