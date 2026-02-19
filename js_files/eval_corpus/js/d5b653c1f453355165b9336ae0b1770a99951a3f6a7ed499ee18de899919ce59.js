
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = { [512]: a3 };
FuzzerInjectionPoint(3);
    v5[512] = 512;
FuzzerInjectionPoint(4);
    const v6 = v5[512];
FuzzerInjectionPoint(5);
    v6 ?? v6;
FuzzerInjectionPoint(6);
    return a2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(f1, f1, f1);
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);