
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = {

    ["xdY"](a2) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            super.asIntN();
FuzzerInjectionPoint(5);
        } catch(e4) {
FuzzerInjectionPoint(6);
            e4.stack;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
v6.xdY();