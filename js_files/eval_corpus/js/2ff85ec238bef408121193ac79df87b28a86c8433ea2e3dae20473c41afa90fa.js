
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v5 = -1000000.0 + 0.9465582471935173;
FuzzerInjectionPoint(3);
    const v6 = -1000000.0 % v5;
FuzzerInjectionPoint(4);
    1073741824 + v5;
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
f2(0.9465582471935173);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2(-1000000.0);
FuzzerInjectionPoint(11);