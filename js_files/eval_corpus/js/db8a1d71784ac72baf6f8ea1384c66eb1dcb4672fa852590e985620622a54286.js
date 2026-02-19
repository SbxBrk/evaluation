
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = {

    m(a2, a3) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            super.o();
FuzzerInjectionPoint(5);
        } catch(e5) {
FuzzerInjectionPoint(6);
            e5.stack;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return Uint8ClampedArray;
FuzzerInjectionPoint(9);
    },

    __proto__: Uint8ClampedArray,

};
FuzzerInjectionPoint(12);
v7.m();