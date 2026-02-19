
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {

    get unscopables() {
FuzzerInjectionPoint(3);
        return this;
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
v1.unscopables;