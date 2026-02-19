
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    a3.search(f2);
FuzzerInjectionPoint(3);
    const v10 = {

        [129](a7, a8) {
FuzzerInjectionPoint(5);
            /\P{scx=Greek}/mdy;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    return a3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2("-23750");