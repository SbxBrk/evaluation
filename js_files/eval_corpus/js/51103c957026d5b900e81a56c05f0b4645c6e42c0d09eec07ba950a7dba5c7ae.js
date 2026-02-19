
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = { constructor: -63504 };
FuzzerInjectionPoint(2);
const v14 = {

    o(a4, a5) {
FuzzerInjectionPoint(4);
        this.undefined(-63504, -63504, a5, undefined, a5);
FuzzerInjectionPoint(5);
        return this;
FuzzerInjectionPoint(6);
    },

    __proto__: v1,

    [undefined](a8, a9) {
FuzzerInjectionPoint(9);
        try {
FuzzerInjectionPoint(10);
            SharedArrayBuffer(-63504);
FuzzerInjectionPoint(11);
        } catch(e12) {
FuzzerInjectionPoint(12);
            e12.stack;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    },

};
FuzzerInjectionPoint(16);
v14.o();