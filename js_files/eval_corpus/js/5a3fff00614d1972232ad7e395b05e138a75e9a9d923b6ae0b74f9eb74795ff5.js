
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1000000.0,2.220446049250313e-16];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return 243;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.toString = f2;
FuzzerInjectionPoint(6);
function f5(a6) {
FuzzerInjectionPoint(7);
    -(-536870912 % +v1);
FuzzerInjectionPoint(8);
    return 243;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f5();
FuzzerInjectionPoint(11);
f5(f5);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(13);
f5();
FuzzerInjectionPoint(14);