
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    try { a2.filter(1721413914); } catch (e) {}
FuzzerInjectionPoint(3);
    const v4 = {};
FuzzerInjectionPoint(4);
    v4.f = v4;
FuzzerInjectionPoint(5);
    return a2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(1721413914);
FuzzerInjectionPoint(8);
f1(f1);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(1721413914);
FuzzerInjectionPoint(11);