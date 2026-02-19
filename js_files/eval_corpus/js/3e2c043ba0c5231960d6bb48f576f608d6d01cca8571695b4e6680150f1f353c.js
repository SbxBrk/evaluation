
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v10 = {

    o(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        [-1053387013,[...a4],536870912,true];
FuzzerInjectionPoint(4);
        return a4;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
try { v10.o(); } catch (e) {}