
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    try { a1(a1, a1, a1, f0); } catch (e) {}
FuzzerInjectionPoint(3);
    function f3(a4, a5) {
FuzzerInjectionPoint(4);
        return f3;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    new Promise(f3);
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);