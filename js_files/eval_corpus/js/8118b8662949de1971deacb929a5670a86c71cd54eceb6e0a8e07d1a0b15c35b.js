
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Symbol.toString = Symbol;
FuzzerInjectionPoint(2);
const v2 = {

    [Symbol]() {
FuzzerInjectionPoint(4);
    },

};