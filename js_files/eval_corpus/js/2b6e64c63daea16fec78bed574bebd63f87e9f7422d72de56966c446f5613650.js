
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = {

    ["xdY"](a3) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            super.asIntN();
FuzzerInjectionPoint(5);
        } catch(e5) {
FuzzerInjectionPoint(6);
            e5.stack;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    },

    __proto__: this,

};
FuzzerInjectionPoint(11);
v7.xdY();