
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(11);
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    return a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
    try { a9.reduceRight(a9, a9, f6); } catch (e) {}
FuzzerInjectionPoint(7);
    a7(f3, f3, a8);
FuzzerInjectionPoint(8);
    return 11;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f6(f6, Array(), v2);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(12);
f6(f6);
FuzzerInjectionPoint(13);