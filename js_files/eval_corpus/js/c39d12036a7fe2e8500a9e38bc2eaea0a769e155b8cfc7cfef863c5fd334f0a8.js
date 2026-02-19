
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try { a2(); } catch (e) {}
FuzzerInjectionPoint(3);
    const v7 = [];
FuzzerInjectionPoint(4);
    return Reflect.apply(Math.max, Math, v7);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = f0(f0, f0);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
f0(f0, f0, v10);
FuzzerInjectionPoint(9);