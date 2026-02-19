
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    try { a5(); } catch (e) {}
FuzzerInjectionPoint(6);
    const v9 = Array();
FuzzerInjectionPoint(7);
    v9.pop();
FuzzerInjectionPoint(8);
    v9.find(f3);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3(f0, f3);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);