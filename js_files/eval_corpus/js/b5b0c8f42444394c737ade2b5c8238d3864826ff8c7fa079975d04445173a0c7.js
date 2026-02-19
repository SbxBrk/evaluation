
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v11 = {

        p(a6, a7) {
FuzzerInjectionPoint(4);
            return a3;
FuzzerInjectionPoint(5);
        },

        ...a3,

        get f() {
FuzzerInjectionPoint(8);
            try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return v11;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1(-15n, f1(-15n, -15n, -15n));