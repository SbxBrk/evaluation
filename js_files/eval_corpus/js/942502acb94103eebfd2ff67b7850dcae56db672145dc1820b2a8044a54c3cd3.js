
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5;
FuzzerInjectionPoint(3);
    try { v5 = new a2(a3, a4, a3, a3); } catch (e) {}
FuzzerInjectionPoint(4);
    const v7 = Math.abs(v5);
FuzzerInjectionPoint(5);
    let v8 = %WasmStruct();
FuzzerInjectionPoint(6);
    ({"a":Int32Array,"d":v8,...v8} = v7);
FuzzerInjectionPoint(7);
    return v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = f1(f1);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(Int32Array, f1, v9);
FuzzerInjectionPoint(12);