
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v3 = {

    __proto__: v0,

    valueOf() {
FuzzerInjectionPoint(5);
        return this.includes();
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
v3.valueOf();