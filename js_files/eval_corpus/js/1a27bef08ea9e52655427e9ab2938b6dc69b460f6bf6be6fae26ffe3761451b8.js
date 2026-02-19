
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new SharedArrayBuffer();
FuzzerInjectionPoint(3);
    const v4 = new DataView(v2);
FuzzerInjectionPoint(4);
    const v5 = v4.setInt16;
FuzzerInjectionPoint(5);
    let v6;
FuzzerInjectionPoint(6);
    try { v6 = v5(v5, f0); } catch (e) {}
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);