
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
    const v4 = `
FuzzerInjectionPoint(6);
        function f5() {
FuzzerInjectionPoint(7);
            return f0;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    `;
FuzzerInjectionPoint(10);
    eval(v4);
FuzzerInjectionPoint(11);
    function f8() {
FuzzerInjectionPoint(12);
        return f0;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f8();
FuzzerInjectionPoint(15);
    f8();
FuzzerInjectionPoint(16);
    %OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(17);
    f8();
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);