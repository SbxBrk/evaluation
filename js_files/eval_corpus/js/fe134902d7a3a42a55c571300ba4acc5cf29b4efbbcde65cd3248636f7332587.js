
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v7 = 4096 & a2;
FuzzerInjectionPoint(3);
    v7--;
FuzzerInjectionPoint(4);
    const v9 = 4.0 / v7;
FuzzerInjectionPoint(5);
    v9 - v9;
FuzzerInjectionPoint(6);
    const t4 = 13;
FuzzerInjectionPoint(7);
    t4.b = v9 & a2;
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);