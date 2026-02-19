
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = WeakMap.bind();
FuzzerInjectionPoint(2);
const v3 = %WasmStruct();
FuzzerInjectionPoint(3);
const v6 = Reflect.construct(Float32Array, [WeakMap,WeakMap,WeakMap,WeakMap], v1);
FuzzerInjectionPoint(4);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
    try { v3(a8, Float32Array, v3); } catch (e) {}
FuzzerInjectionPoint(6);
    return f7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f7();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f7(v6, v6, v1));
FuzzerInjectionPoint(10);
f7();
FuzzerInjectionPoint(11);