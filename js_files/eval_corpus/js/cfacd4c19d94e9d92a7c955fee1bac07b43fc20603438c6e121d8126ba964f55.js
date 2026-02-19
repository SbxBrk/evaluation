
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = [WeakSet];
FuzzerInjectionPoint(3);
    const v4 = { __proto__: v3 };
FuzzerInjectionPoint(4);
    v3.pop();
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = f0();
FuzzerInjectionPoint(8);
f0(v6);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v6);
FuzzerInjectionPoint(11);