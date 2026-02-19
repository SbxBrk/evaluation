
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    try { a2(f0); } catch (e) {}
FuzzerInjectionPoint(3);
    const v5 = new ArrayBuffer(a2, a2);
FuzzerInjectionPoint(4);
    const v7 = new DataView(v5);
FuzzerInjectionPoint(5);
    try { v7.getFloat32(); } catch (e) {}
FuzzerInjectionPoint(6);
    return a2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f0(f0, f0);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(f0, v9);
FuzzerInjectionPoint(11);