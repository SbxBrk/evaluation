
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    [-1.0]: -1.0,

    get e() {
FuzzerInjectionPoint(4);
        delete this.f;
FuzzerInjectionPoint(5);
        return this;
FuzzerInjectionPoint(6);
    },

    f: 2.2250738585072014e-308,

};
FuzzerInjectionPoint(9);
const v5 = { ...v4 };