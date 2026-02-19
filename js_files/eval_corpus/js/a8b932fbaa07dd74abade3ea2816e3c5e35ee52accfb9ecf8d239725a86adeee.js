
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = {

    o(a1) {
FuzzerInjectionPoint(3);
        Reflect.setPrototypeOf(this.__proto__, [Reflect,Reflect,Reflect]);
FuzzerInjectionPoint(4);
        return this;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
v6.o(v6, v6, v6, v6);