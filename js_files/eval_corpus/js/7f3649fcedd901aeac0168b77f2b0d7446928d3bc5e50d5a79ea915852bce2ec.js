
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return -1241904714 + a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
    return ([5.0,-2.0,-1000.0]).reduceRight(f1, -1241904714);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f5(f5, -1241904714, f5(-1241904714, f1, f5));
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(9);
f5();
FuzzerInjectionPoint(10);