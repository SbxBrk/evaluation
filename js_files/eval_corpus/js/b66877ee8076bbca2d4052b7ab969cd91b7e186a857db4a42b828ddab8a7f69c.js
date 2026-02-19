
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try { (3397).join(); } catch (e) {}
FuzzerInjectionPoint(3);
    Math.cosh(f0);
FuzzerInjectionPoint(4);
    Math.sin(9223372036854775807);
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0());
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);