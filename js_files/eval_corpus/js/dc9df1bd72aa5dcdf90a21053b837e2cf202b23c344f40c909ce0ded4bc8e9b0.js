
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = a1++;
FuzzerInjectionPoint(3);
    function f5(a6, a7) {
FuzzerInjectionPoint(4);
        return f0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f5(f5, v3);
FuzzerInjectionPoint(7);
    return Number.isInteger(a2);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f10(a11, a12, a13) {
FuzzerInjectionPoint(10);
    ([-2.2250738585072014e-308,0.9876965848841393]).reduceRight(f0);
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v16 = f10();
FuzzerInjectionPoint(14);
f10(f0, v16, v16);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(16);
f10();
FuzzerInjectionPoint(17);