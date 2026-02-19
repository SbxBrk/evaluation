
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v7 = 4096 & (a2 >>= -1298655107);
FuzzerInjectionPoint(3);
    const v8 = v7++;
FuzzerInjectionPoint(4);
    const t2 = -1298655107;
FuzzerInjectionPoint(5);
    t2.b = (4.0 / v7) << a2;
FuzzerInjectionPoint(6);
    return v8;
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