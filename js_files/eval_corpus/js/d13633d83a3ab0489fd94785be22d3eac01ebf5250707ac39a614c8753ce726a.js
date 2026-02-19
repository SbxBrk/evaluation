
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = new ArrayBuffer(a1, a1);
FuzzerInjectionPoint(3);
    const v6 = new DataView(v4);
FuzzerInjectionPoint(4);
    let v7;
FuzzerInjectionPoint(5);
    try { v7 = v6.getUint16(); } catch (e) {}
FuzzerInjectionPoint(6);
    const v8 = v7 ?? ArrayBuffer;
FuzzerInjectionPoint(7);
    v8.e = v8;
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f0(f0, f0);
FuzzerInjectionPoint(11);
const v10 = f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v9, v10);
FuzzerInjectionPoint(14);