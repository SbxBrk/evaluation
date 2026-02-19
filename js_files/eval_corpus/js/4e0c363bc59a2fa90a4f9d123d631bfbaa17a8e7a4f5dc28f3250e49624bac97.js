
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = {

    [1073741824n](a2, a3, a4) {
FuzzerInjectionPoint(3);
        super.f = this;
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
const t5 = v5[1073741824];
FuzzerInjectionPoint(7);
t5(1073741824n, 1073741824n, 1073741824n);