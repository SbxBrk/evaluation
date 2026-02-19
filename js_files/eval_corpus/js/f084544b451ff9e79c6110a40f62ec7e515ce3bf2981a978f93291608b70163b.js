
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(2);
    const v10 = {

        [a6]: 268435441n,

        set a(a9) {
FuzzerInjectionPoint(5);
        },

        2680592232: a7,

    };
FuzzerInjectionPoint(8);
    return v10;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4(2773, 2773);
FuzzerInjectionPoint(11);
f4(156, 0);