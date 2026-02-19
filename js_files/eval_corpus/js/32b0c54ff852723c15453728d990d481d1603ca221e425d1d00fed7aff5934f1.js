
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v9 = {

        ...a4,

        get f() {
FuzzerInjectionPoint(5);
            try { JSON.parse("ri"); } catch (e) {}
FuzzerInjectionPoint(6);
            return JSON;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return v9;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2(-5n, f2());