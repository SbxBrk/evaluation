
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v5 = {

    ["buffer"](a3) {
FuzzerInjectionPoint(5);
        a3.localeCompare(C0, C0);
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
v5.buffer("buffer");