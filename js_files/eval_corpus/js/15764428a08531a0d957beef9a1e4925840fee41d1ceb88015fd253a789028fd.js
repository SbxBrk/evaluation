
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = {

    get e() {
FuzzerInjectionPoint(3);
        return delete this.f;
FuzzerInjectionPoint(4);
    },

    f: 2.2250738585072014e-308,

};
FuzzerInjectionPoint(7);
const v4 = { ...v3 };