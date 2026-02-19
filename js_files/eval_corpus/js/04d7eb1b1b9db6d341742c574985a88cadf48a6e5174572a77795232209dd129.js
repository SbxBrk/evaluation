
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = {

    [3.0](a2, a3, a4) {
FuzzerInjectionPoint(3);
    },

};
FuzzerInjectionPoint(5);
({}).constructor.freeze(v5)[3];