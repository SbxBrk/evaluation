
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = {

        set d(a3) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    return v4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v5 = f0();
FuzzerInjectionPoint(9);
f0().constructor.getOwnPropertyDescriptors(v5);