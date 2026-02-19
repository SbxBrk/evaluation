
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = { [512]: a3 };
FuzzerInjectionPoint(3);
    eval(a2);
FuzzerInjectionPoint(4);
    v5[512] = 512;
FuzzerInjectionPoint(5);
    const v8 = v5[512];
FuzzerInjectionPoint(6);
    v8 ?? v8;
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);