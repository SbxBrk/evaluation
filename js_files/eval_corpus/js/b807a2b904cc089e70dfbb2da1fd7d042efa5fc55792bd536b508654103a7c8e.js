
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v3 = -1024;
FuzzerInjectionPoint(3);
    const v4 = v3++;
FuzzerInjectionPoint(4);
    const v5 = Math.expm1(v3);
FuzzerInjectionPoint(5);
    v5 / v5;
FuzzerInjectionPoint(6);
    const v7 = Math.tan(v4);
FuzzerInjectionPoint(7);
    v7 > v7;
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(f0);
FuzzerInjectionPoint(14);