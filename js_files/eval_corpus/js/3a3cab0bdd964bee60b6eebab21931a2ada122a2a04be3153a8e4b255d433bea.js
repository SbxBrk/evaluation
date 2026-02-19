
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    const v10 = new ArrayBuffer();
FuzzerInjectionPoint(6);
    const v12 = new DataView(v10);
FuzzerInjectionPoint(7);
    try { v12.setUint8(F0, a8); } catch (e) {}
FuzzerInjectionPoint(8);
    return ArrayBuffer;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f6(f6, f6);
FuzzerInjectionPoint(11);
f6(F0, F0);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(13);
f6(f6, F0);
FuzzerInjectionPoint(14);