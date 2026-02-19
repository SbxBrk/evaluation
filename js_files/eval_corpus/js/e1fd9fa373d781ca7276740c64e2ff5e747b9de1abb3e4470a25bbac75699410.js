
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {

    get c() {
FuzzerInjectionPoint(3);
        return this;
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
for (const v2 in v1) {
FuzzerInjectionPoint(7);
}