
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new ArrayBuffer();
FuzzerInjectionPoint(2);
const v3 = new DataView(v1);
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    const v8 = { value: a7 };
FuzzerInjectionPoint(5);
    const v9 = v8.value;
FuzzerInjectionPoint(6);
    try { v9.setFloat32(v9); } catch (e) {}
FuzzerInjectionPoint(7);
    return v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f4.call();
FuzzerInjectionPoint(10);
f4(v11, v11, v3);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
f4(v3, v1, ArrayBuffer);
FuzzerInjectionPoint(13);