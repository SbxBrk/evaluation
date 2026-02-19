
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = new SharedArrayBuffer(512);
FuzzerInjectionPoint(3);
    const v5 = DataView.prototype;
FuzzerInjectionPoint(4);
    let v6;
FuzzerInjectionPoint(5);
    try { v6 = v5.getInt16(v5, v5, v5); } catch (e) {}
FuzzerInjectionPoint(6);
    const v7 = new DataView(v3);
FuzzerInjectionPoint(7);
    return v7.setInt16(v6, v5);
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