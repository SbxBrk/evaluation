
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    get a() {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            super.asIntN();
FuzzerInjectionPoint(5);
        } catch(e2) {
FuzzerInjectionPoint(6);
            e2.stack;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return this;
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
const v5 = { ...v4 };