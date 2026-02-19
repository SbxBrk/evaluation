
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-12];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    try { a2(f1, a4); } catch (e) {}
FuzzerInjectionPoint(4);
    const v9 = +2.2250738585072014e-308;
FuzzerInjectionPoint(5);
    ~-9007199254740992;
FuzzerInjectionPoint(6);
    -6751 - v9;
FuzzerInjectionPoint(7);
    return v9 || v0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(f1);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);