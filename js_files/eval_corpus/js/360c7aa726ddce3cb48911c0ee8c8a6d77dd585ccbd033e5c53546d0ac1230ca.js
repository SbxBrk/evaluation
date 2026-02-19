
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    valueOf() {
FuzzerInjectionPoint(3);
        return Math.sin(64);
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
v4.valueOf(v4, v4, v4);