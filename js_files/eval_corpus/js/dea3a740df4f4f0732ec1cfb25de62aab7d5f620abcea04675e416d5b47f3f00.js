
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 5;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    return f1(-663532.7850352083, -663532.7850352083, 5, ...[-1000.0,-2.220446049250313e-16,2.220446049250313e-16,1000000000.0,-215903.00436556258,-1.0,-2.0,-9.434157637830042e+307,-1.7976931348623157e+308,946108.5757030437]);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);