
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = {

        [0.0](a3, a4) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    return v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v6 = f0();
FuzzerInjectionPoint(9);
const v7 = { ...v6, 268435456: f0 };