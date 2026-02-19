
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = new ArrayBuffer();
FuzzerInjectionPoint(3);
    const v6 = new DataView(v4);
FuzzerInjectionPoint(4);
    try { v6.setFloat64(a1, a1); } catch (e) {}
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f0(f0, f0);
FuzzerInjectionPoint(8);
const v9 = f0(f0, v8);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v9, v8);
FuzzerInjectionPoint(11);