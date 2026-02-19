
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor(constructor, constructor, constructor);
FuzzerInjectionPoint(2);
const v4 = {

    get unscopables() {
FuzzerInjectionPoint(4);
        return this.constructor;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
v4.unscopables.entries(v1);