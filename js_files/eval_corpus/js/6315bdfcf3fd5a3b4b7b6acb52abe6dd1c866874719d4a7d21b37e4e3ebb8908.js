
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000.0,2.220446049250313e-16];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    let v3 = -536870912;
FuzzerInjectionPoint(4);
    const v4 = +v0;
FuzzerInjectionPoint(5);
    v3++ % v4;
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(f1);
FuzzerInjectionPoint(12);