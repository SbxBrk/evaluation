
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v7 = Array(Int16Array);
FuzzerInjectionPoint(3);
    v7.reduceRight(f2);
FuzzerInjectionPoint(4);
    v7[103] = 3;
FuzzerInjectionPoint(5);
    return Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2(f2, 3, f2);
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);