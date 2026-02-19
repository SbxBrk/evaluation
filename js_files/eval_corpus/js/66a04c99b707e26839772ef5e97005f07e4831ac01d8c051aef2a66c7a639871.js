
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = {

    m(a1, a2) {
FuzzerInjectionPoint(3);
        Math.atan2(9007199254740991, -19446);
FuzzerInjectionPoint(4);
        return a1;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
v7.m(v7, v7, v7, v7);