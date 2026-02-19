
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a2 << a2;
FuzzerInjectionPoint(3);
    try { a1(); } catch (e) {}
FuzzerInjectionPoint(4);
    a3 != (v4 & a2);
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f0();
FuzzerInjectionPoint(8);
const v9 = f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v8, f0, v9);
FuzzerInjectionPoint(11);