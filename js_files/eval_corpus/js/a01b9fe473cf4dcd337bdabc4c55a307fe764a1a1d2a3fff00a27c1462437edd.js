
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {

    set c(a1) {
FuzzerInjectionPoint(3);
    },

};
FuzzerInjectionPoint(5);
v2.constructor.seal(v2);