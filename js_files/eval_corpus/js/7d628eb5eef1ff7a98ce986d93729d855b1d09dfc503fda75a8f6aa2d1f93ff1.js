
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {

    ...256,

    get c() {
FuzzerInjectionPoint(4);
        return 256;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
const v4 = new Proxy(v2, v2);
FuzzerInjectionPoint(8);
Object.seal(v4);
FuzzerInjectionPoint(9);
for (const v7 in v2) {
FuzzerInjectionPoint(10);
}