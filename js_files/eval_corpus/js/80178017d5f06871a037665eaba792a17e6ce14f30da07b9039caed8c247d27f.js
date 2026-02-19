
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new ArrayBuffer(ArrayBuffer);
FuzzerInjectionPoint(3);
    const v4 = new DataView(v2);
FuzzerInjectionPoint(4);
    const v5 = v4.getFloat64;
FuzzerInjectionPoint(5);
    try { v5(v5, DataView, v5, f0); } catch (e) {}
FuzzerInjectionPoint(6);
    return DataView;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);