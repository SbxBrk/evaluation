
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {

    set b(a1) {
FuzzerInjectionPoint(3);
    },

};
FuzzerInjectionPoint(5);
JSON.stringify(v2);