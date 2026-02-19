
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = constructor(a2, a2)?.TypeError;
FuzzerInjectionPoint(3);
    const v6 = v5();
FuzzerInjectionPoint(4);
    v6.AsyncDisposableStack = v5;
FuzzerInjectionPoint(5);
    v6.AsyncDisposableStack;
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);