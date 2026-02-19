
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = {

        ...a1,

        get a() {
FuzzerInjectionPoint(5);
            this.p22 = this;
FuzzerInjectionPoint(6);
            return a1;
FuzzerInjectionPoint(7);
        },

        ...a1,

        h: a1,

    };
FuzzerInjectionPoint(11);
    return v3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0(f0));