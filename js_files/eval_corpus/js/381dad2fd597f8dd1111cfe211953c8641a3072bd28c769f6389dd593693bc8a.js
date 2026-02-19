
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
        a2 = NaN;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return a2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(NaN, NaN, NaN);
FuzzerInjectionPoint(8);
Math.valueOf = f1;
FuzzerInjectionPoint(9);
Math.log10(Math);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(NaN, NaN, NaN);
FuzzerInjectionPoint(12);