
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    ([NaN,-0.0]).reduceRight(f0);
FuzzerInjectionPoint(6);
    return f3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(f3, f0, f0);
FuzzerInjectionPoint(12);