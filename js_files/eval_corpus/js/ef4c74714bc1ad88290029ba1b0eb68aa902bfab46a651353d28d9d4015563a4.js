
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    with (Date) {
FuzzerInjectionPoint(3);
        const v4 = `
FuzzerInjectionPoint(4);
            function f5() {
FuzzerInjectionPoint(5);
                return a1;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            f5();
FuzzerInjectionPoint(8);
        `;
FuzzerInjectionPoint(9);
        eval(v4);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0, f0);
FuzzerInjectionPoint(14);