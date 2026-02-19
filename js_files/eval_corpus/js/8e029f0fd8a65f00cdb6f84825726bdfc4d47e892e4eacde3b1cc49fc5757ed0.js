
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v13 = {

    get c() {
FuzzerInjectionPoint(3);
        return undefined;
FuzzerInjectionPoint(4);
    },

    o(a3, a4) {
FuzzerInjectionPoint(6);
        return this.undefined();
FuzzerInjectionPoint(7);
    },

    [undefined](a7, a8) {
FuzzerInjectionPoint(9);
        try {
FuzzerInjectionPoint(10);
            SharedArrayBuffer(a7, a7);
FuzzerInjectionPoint(11);
        } catch(e11) {
FuzzerInjectionPoint(12);
            e11.stack;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    },

};
FuzzerInjectionPoint(16);
v13.o();