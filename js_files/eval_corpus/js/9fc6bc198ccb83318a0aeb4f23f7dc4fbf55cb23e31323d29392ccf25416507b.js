
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

    f;

}
FuzzerInjectionPoint(6);
const v2 = new C1();
FuzzerInjectionPoint(7);
const v7 = {

    [C0](a4, a5, a6) {
FuzzerInjectionPoint(9);
    },

    ...v2,

};