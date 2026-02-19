
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new ArrayBuffer(ArrayBuffer);
FuzzerInjectionPoint(2);
const v3 = new DataView(v1);
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    const v9 = ({ value: v3 }).value;
FuzzerInjectionPoint(5);
    let v10;
FuzzerInjectionPoint(6);
    try { v10 = v9.setFloat32(); } catch (e) {}
FuzzerInjectionPoint(7);
    return v10;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f4.call(v1);
FuzzerInjectionPoint(10);
const v12 = f4(v11, v11, v3);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
f4(v11, v12, v12);
FuzzerInjectionPoint(13);