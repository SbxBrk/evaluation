
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new ArrayBuffer();
FuzzerInjectionPoint(3);
    const v7 = new DataView(v5);
FuzzerInjectionPoint(4);
    let v8;
FuzzerInjectionPoint(5);
    try { v8 = v7.setFloat16(0, 0); } catch (e) {}
FuzzerInjectionPoint(6);
    return v8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f1(0, 0);
FuzzerInjectionPoint(9);
f1(f1, 0);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(v9, 0);
FuzzerInjectionPoint(12);