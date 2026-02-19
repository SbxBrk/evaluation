
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = {

    o(a1, a2, a3) {
FuzzerInjectionPoint(3);
        gc();
FuzzerInjectionPoint(4);
        return a1;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
v6.o();