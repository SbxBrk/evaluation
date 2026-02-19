
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
this.d = this;
FuzzerInjectionPoint(2);
delete this.d;
FuzzerInjectionPoint(3);
const v9 = {

    ["xdY"](a5) {
FuzzerInjectionPoint(5);
        try {
FuzzerInjectionPoint(6);
            super.asIntN();
FuzzerInjectionPoint(7);
        } catch(e7) {
FuzzerInjectionPoint(8);
            e7.stack;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    },

    __proto__: this,

};
FuzzerInjectionPoint(13);
v9.xdY();