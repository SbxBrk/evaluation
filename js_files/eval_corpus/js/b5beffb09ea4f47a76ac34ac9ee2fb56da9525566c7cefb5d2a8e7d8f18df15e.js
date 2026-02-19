
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v10 = {

    o(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        [-1053387013,[...a4],536870912,false];
FuzzerInjectionPoint(4);
        return a5;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
try { v10.o(); } catch (e) {}