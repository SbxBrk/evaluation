
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(ab)\1/dv;
FuzzerInjectionPoint(2);
const v3 = new Uint16Array(1622);
FuzzerInjectionPoint(3);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
    let v9 = %WasmArray();
FuzzerInjectionPoint(5);
    const v10 = v3[512];
FuzzerInjectionPoint(6);
    let v11;
FuzzerInjectionPoint(7);
    try { v11 = new a7(v0, a6, 1622, ...a8); } catch (e) {}
FuzzerInjectionPoint(8);
    const t7 = 3650;
FuzzerInjectionPoint(9);
    t7.toString = v11;
FuzzerInjectionPoint(10);
    v9 = v10;
FuzzerInjectionPoint(11);
    return v11;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f5(Uint16Array, f5, v3);
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(16);
f5();
FuzzerInjectionPoint(17);