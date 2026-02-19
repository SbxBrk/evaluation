
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = new BigUint64Array();
FuzzerInjectionPoint(3);
    try { Uint32Array.apply("maxByteLength", v6); } catch (e) {}
FuzzerInjectionPoint(4);
    return BigUint64Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0(f0(f0, f0, f0), f0, f0);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);