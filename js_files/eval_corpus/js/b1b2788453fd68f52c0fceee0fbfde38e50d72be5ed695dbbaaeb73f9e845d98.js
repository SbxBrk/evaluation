
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = %WasmStruct();
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = f1();
FuzzerInjectionPoint(6);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
    const v10 = { b: v5 };
FuzzerInjectionPoint(8);
    return v0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = f6();
FuzzerInjectionPoint(11);
const v12 = f6(v5, v11, f6);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(13);
f6(v12, v0, v11);
FuzzerInjectionPoint(14);