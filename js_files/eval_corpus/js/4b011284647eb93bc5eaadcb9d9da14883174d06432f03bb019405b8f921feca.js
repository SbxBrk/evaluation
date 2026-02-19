
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new ArrayBuffer();
FuzzerInjectionPoint(2);
const v3 = new DataView(v1);
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    const v8 = { value: v3 };
FuzzerInjectionPoint(5);
    const v9 = v8.value;
FuzzerInjectionPoint(6);
    let v10;
FuzzerInjectionPoint(7);
    try { v10 = v9.setBigUint64(v9, a6, a7, v1, v8); } catch (e) {}
FuzzerInjectionPoint(8);
    return v10;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4(f4, f4(f4, DataView, ArrayBuffer), ArrayBuffer);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
f4(v1, f4, DataView);
FuzzerInjectionPoint(13);