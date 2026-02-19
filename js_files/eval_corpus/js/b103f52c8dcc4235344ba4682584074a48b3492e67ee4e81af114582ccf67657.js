
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = new ArrayBuffer();
FuzzerInjectionPoint(3);
    const v5 = new DataView(v3);
FuzzerInjectionPoint(4);
    try { v5.setFloat64(4294967296, 4294967296); } catch (e) {}
FuzzerInjectionPoint(5);
    const v7 = {};
FuzzerInjectionPoint(6);
    const v8 = v7.valueOf(DataView, f0, DataView, v7);
FuzzerInjectionPoint(7);
    return v8 ?? v8;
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