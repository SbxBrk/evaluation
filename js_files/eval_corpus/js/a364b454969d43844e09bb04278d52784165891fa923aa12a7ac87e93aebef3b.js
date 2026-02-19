
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a1 ?? a1;
FuzzerInjectionPoint(3);
    v4 / v4;
FuzzerInjectionPoint(4);
    const v6 = a1 ?? a1;
FuzzerInjectionPoint(5);
    let v7 = v6 ?? v6;
FuzzerInjectionPoint(6);
    v7--;
FuzzerInjectionPoint(7);
    a3 ?? a3;
FuzzerInjectionPoint(8);
    return a1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f0();
FuzzerInjectionPoint(11);
const v11 = f0(v10, f0, v10);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v10, v11, v11);
FuzzerInjectionPoint(14);