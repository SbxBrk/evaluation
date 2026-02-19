
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(57);
FuzzerInjectionPoint(2);
const v11 = {

    m(a4, a5, a6, a7) {
FuzzerInjectionPoint(4);
        Math.floor(v2 + v2);
FuzzerInjectionPoint(5);
        return 57;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
v11.m(Array);