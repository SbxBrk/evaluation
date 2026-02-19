
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(3);
    const v3 = new Float32Array(a1, a1, a1);
FuzzerInjectionPoint(4);
    const v4 = v3.__proto__;
FuzzerInjectionPoint(5);
    let v5;
FuzzerInjectionPoint(6);
    try { v5 = v4.values(); } catch (e) {}
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);