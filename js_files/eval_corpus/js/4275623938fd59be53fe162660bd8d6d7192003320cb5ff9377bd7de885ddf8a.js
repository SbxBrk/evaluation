
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try { a1(); } catch (e) {}
FuzzerInjectionPoint(3);
    let v5 = 37918n;
FuzzerInjectionPoint(4);
    v5--;
FuzzerInjectionPoint(5);
    let v7 = v5 / v5;
FuzzerInjectionPoint(6);
    return v7++;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f0(f0);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(f0, v9, v9);
FuzzerInjectionPoint(11);