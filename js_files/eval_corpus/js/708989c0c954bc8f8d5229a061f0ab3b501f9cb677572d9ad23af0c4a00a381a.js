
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
    const v7 = v5 / v5;
FuzzerInjectionPoint(6);
    let v8 = v7 % v7;
FuzzerInjectionPoint(7);
    v8++;
FuzzerInjectionPoint(8);
    return a2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f0(f0);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(f0, f0, v10);
FuzzerInjectionPoint(13);