
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
this.asIntN = BigUint64Array;
FuzzerInjectionPoint(2);
const v8 = {

    ["xdY"](a4) {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            super.asIntN();
FuzzerInjectionPoint(6);
        } catch(e6) {
FuzzerInjectionPoint(7);
            e6.stack;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    },

    __proto__: this,

    ...this,

};
FuzzerInjectionPoint(13);
v8.xdY(BigUint64Array, v8);