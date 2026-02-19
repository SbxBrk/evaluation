
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = new ArrayBuffer(a2, a2);
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v6 = a1 << f0;
FuzzerInjectionPoint(6);
    const v8 = new DataView(v4);
FuzzerInjectionPoint(7);
    try { v8.setBigUint64(a2, v6); } catch (e) {}
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f0(f0, f0);
FuzzerInjectionPoint(11);
const v11 = v10(v10, v10);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(f0, v11);
FuzzerInjectionPoint(14);