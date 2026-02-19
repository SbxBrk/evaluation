
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(2);
    const v14 = {

        [a6](a9, a10, a11, a12) {
FuzzerInjectionPoint(4);
            false === 6n;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return f4;
FuzzerInjectionPoint(8);
}