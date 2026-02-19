
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v10 = {

    __proto__: C1,

    b: C1,

    a: 844.4178131361871,

    toString(a3, a4, a5, a6) {
FuzzerInjectionPoint(8);
        return a6;
FuzzerInjectionPoint(9);
    },

    [C1](a8, a9) {
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
const v16 = {

    [129]: "d",

    set b(a15) {
FuzzerInjectionPoint(16);
    },

    b: "symbol",

};