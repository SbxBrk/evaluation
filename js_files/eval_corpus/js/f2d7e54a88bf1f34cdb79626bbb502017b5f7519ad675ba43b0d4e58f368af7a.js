
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = -0.0 >= -0.0;
FuzzerInjectionPoint(3);
    (v6 / v6) >> Int8Array;
FuzzerInjectionPoint(4);
    return a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(f1, Int8Array, Int8Array);
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);