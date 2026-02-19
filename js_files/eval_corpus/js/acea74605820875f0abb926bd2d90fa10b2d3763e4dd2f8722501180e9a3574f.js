
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v7 = 4096 & (a2 >>= 13);
FuzzerInjectionPoint(3);
    v7++;
FuzzerInjectionPoint(4);
    const t2 = 13;
FuzzerInjectionPoint(5);
    t2.b = (4.0 / v7) << a2;
FuzzerInjectionPoint(6);
    return 4.0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);