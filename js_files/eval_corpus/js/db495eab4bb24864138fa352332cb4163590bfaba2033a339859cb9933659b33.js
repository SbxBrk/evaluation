
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = {

    valueOf(a1, a2) {
FuzzerInjectionPoint(3);
        gc();
FuzzerInjectionPoint(4);
        return this;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
function f6(a7, a8) {
FuzzerInjectionPoint(8);
    const v11 = {

        ...a7,

        get c() {
FuzzerInjectionPoint(11);
            a8 << this;
FuzzerInjectionPoint(12);
            return a7;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v11;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f6(f6(v5));
FuzzerInjectionPoint(18);
gc();