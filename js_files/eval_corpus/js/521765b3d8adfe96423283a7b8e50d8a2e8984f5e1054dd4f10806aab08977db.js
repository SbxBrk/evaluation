
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.iterator;
FuzzerInjectionPoint(2);
const v3 = {

    [v1]() {
FuzzerInjectionPoint(4);
    },

};