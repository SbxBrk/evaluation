
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F1(a3, a4) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f5(a6, a7, a8, a9) {
FuzzerInjectionPoint(8);
    const v22 = {

        toString(a11, a12, a13, a14) {
FuzzerInjectionPoint(10);
            function f15(a16, a17, a18, a19) {
FuzzerInjectionPoint(11);
                const v20 = { ...this };
FuzzerInjectionPoint(12);
                return a12;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            f15(f15, f5, a13, a11);
FuzzerInjectionPoint(15);
            return a6;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return v22.toString();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f5();
FuzzerInjectionPoint(21);
function F25(a27, a28) {
FuzzerInjectionPoint(22);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
}