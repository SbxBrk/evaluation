
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8ClampedArray.o = Uint8ClampedArray;
FuzzerInjectionPoint(2);
const v7 = {

    m(a2, a3) {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            super.o();
FuzzerInjectionPoint(6);
        } catch(e5) {
FuzzerInjectionPoint(7);
            e5.stack;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return a2;
FuzzerInjectionPoint(10);
    },

    __proto__: Uint8ClampedArray,

};
FuzzerInjectionPoint(13);
v7.o = Uint8ClampedArray;
FuzzerInjectionPoint(14);
v7.m();