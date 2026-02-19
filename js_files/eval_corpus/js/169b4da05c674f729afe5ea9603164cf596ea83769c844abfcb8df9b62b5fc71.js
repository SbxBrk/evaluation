
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2, a3) {
FuzzerInjectionPoint(5);
    const v4 = a2--;
FuzzerInjectionPoint(6);
    const v17 = {

        toString(a6, a7, a8, a9) {
FuzzerInjectionPoint(8);
            function f10(a11, a12, a13, a14) {
FuzzerInjectionPoint(9);
                const v15 = { ...this };
FuzzerInjectionPoint(10);
                return a11;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            f10(a3, f10, v4, a6);
FuzzerInjectionPoint(13);
            return a2;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    return v17;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1(f1(f1, f1));
FuzzerInjectionPoint(19);
function f20(a21, a22, a23) {
FuzzerInjectionPoint(20);
    return a23;
FuzzerInjectionPoint(21);
}