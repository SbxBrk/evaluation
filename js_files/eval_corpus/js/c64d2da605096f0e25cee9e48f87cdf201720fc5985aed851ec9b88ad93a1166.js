
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try { g.apply(g, g, g, g, f0); } catch (e) {}
FuzzerInjectionPoint(3);
    eval();
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
function f8(a9, a10) {
FuzzerInjectionPoint(11);
    return a10;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const g = f8;
FuzzerInjectionPoint(14);