
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a1 ?? a1;
FuzzerInjectionPoint(3);
    const v5 = v4 / v4;
FuzzerInjectionPoint(4);
    v5 - v5;
FuzzerInjectionPoint(5);
    let v7 = a1 ?? a1;
FuzzerInjectionPoint(6);
    Number.isNaN(v7--);
FuzzerInjectionPoint(7);
    const v11 = a3 ?? a3;
FuzzerInjectionPoint(8);
    v11 ?? v11;
FuzzerInjectionPoint(9);
    return a3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0(f0);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);