
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = new Float32Array(129);
FuzzerInjectionPoint(3);
    const v7 = v6[58];
FuzzerInjectionPoint(4);
    try { Math(); } catch (e) {}
FuzzerInjectionPoint(5);
    return Math.sign(v7);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v11 = f0();
FuzzerInjectionPoint(8);
const v12 = f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v11, f0, v12);
FuzzerInjectionPoint(11);