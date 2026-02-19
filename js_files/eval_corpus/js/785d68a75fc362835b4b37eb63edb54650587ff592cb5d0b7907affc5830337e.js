
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = {

        [1000000000000.0]: 8,

        set e(a4) {
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
const v7 = f0();
FuzzerInjectionPoint(11);
v7[1000000000000] = v7;