
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = -(-663532.7850352083);
FuzzerInjectionPoint(3);
    let v3 = v2 << v2;
FuzzerInjectionPoint(4);
    v3--;
FuzzerInjectionPoint(5);
    const v5 = {};
FuzzerInjectionPoint(6);
    try { v5.n(v3); } catch (e) {}
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);