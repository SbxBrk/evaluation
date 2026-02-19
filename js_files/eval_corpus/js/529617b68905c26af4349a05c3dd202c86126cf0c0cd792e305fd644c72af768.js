
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v9 = {

        [268435440]: "string",

        set d(a6) {
FuzzerInjectionPoint(7);
        },

        set g(a8) {
FuzzerInjectionPoint(9);
        },

        d: -0.0,

    };
FuzzerInjectionPoint(12);
    return 268435440;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
C1.toString = f2;
FuzzerInjectionPoint(15);
class C10 {

    static [C1];

}