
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
    const v5 = v3 >> v3;
FuzzerInjectionPoint(6);
    const v6 = {};
FuzzerInjectionPoint(7);
    v6.e = v5;
FuzzerInjectionPoint(8);
    try { v6.n(v3); } catch (e) {}
FuzzerInjectionPoint(9);
    return v2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0.prototype.constructor();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);