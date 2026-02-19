
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v7 = {

        o(a3, a4, a5, a6) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    return v7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { JSON.stringify(268435441, f0); } catch (e) {}