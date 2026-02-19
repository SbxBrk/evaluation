
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v8 = {

        ...a3,

        get f() {
FuzzerInjectionPoint(5);
            try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(6);
            return a2;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return v8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(-15n, f1());