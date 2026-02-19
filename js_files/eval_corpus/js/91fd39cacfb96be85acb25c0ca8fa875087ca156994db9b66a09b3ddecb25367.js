
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return 92026186 - !a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
    ([-559291.8639241392,5.0,-1000000.0]).reduceRight(f1);
FuzzerInjectionPoint(6);
    return a8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f6();
FuzzerInjectionPoint(9);
f6();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(11);
f6();
FuzzerInjectionPoint(12);