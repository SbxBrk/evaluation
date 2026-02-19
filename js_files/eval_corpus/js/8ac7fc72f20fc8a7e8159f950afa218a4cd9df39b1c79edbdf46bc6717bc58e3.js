
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(5);
    try { (3397).join(); } catch (e) {}
FuzzerInjectionPoint(6);
    Math.cosh(f0);
FuzzerInjectionPoint(7);
    Math.sin(9223372036854775807);
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v12 = f1(f1, f1, f1());
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(12);
v12(v12, v12, f1);
FuzzerInjectionPoint(13);