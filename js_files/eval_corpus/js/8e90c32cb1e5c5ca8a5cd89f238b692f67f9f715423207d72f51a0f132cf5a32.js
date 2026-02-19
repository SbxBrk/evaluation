
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v7 = {

        toString(a2, a3) {
FuzzerInjectionPoint(4);
            return a2;
FuzzerInjectionPoint(5);
        },

        ...f0,

        get a() {
FuzzerInjectionPoint(8);
            return this;
FuzzerInjectionPoint(9);
        },

        set a(a6) {
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v7;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();