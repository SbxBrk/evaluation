
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(65536);
FuzzerInjectionPoint(2);
const v5 = Array(17601);
FuzzerInjectionPoint(3);
const v8 = {

    [v2](a7) {
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
v5[8697] = v2;
FuzzerInjectionPoint(8);
JSON.stringify(v5);