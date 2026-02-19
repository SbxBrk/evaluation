
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v17 = {

        toString(a6, a7, a8, a9) {
FuzzerInjectionPoint(4);
            function f10(a11, a12, a13, a14) {
FuzzerInjectionPoint(5);
                const v15 = { ...this };
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            f10();
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return v17;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0().toString();
FuzzerInjectionPoint(13);
function F20(a22) {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
function f23(a24, a25, a26) {
FuzzerInjectionPoint(17);
}