
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [0];
FuzzerInjectionPoint(3);
    const v3 = v2.__proto__;
FuzzerInjectionPoint(4);
    try { v3.findLastIndex(v3, f0, f0, v2); } catch (e) {}
FuzzerInjectionPoint(5);
    %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0(f0(f0()));
FuzzerInjectionPoint(9);