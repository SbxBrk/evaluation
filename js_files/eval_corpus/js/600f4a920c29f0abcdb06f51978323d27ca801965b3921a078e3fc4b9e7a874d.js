
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new SharedArrayBuffer(SharedArrayBuffer, SharedArrayBuffer);
FuzzerInjectionPoint(3);
    const v4 = new DataView(v2);
FuzzerInjectionPoint(4);
    try { v4.setInt8(f0, SharedArrayBuffer); } catch (e) {}
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
const v7 = f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(10);
v7();
FuzzerInjectionPoint(11);