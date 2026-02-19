
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = Array(a3);
FuzzerInjectionPoint(3);
    let v7;
FuzzerInjectionPoint(4);
    try { v7 = v6.find(); } catch (e) {}
FuzzerInjectionPoint(5);
    v7 ?? v7;
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f1(10, 10);
FuzzerInjectionPoint(9);
const v10 = f1(v9, f1, 10);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(v9, f1, v10);
FuzzerInjectionPoint(12);