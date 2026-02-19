
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v5 = {

    valueOf() {
FuzzerInjectionPoint(4);
        return v0.fill(this, Symbol, -846.1740373215363);
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
4096 % { ...v5 };