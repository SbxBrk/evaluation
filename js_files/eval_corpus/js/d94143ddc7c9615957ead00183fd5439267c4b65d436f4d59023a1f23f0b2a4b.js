
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new ArrayBuffer();
FuzzerInjectionPoint(3);
    const v4 = new DataView(v2);
FuzzerInjectionPoint(4);
    const v5 = DataView <= v4;
FuzzerInjectionPoint(5);
    const v6 = v5 ? DataView : v4;
FuzzerInjectionPoint(6);
    try { v6.setFloat64(v5, v6, v6, f0, v6); } catch (e) {}
FuzzerInjectionPoint(7);
    return DataView;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);