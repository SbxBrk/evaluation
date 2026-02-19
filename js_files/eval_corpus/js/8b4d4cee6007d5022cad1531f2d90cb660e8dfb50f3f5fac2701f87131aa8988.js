
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v7 = Math.sign(a4);
FuzzerInjectionPoint(3);
    let v9;
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
    const t0 = -57479;
FuzzerInjectionPoint(6);
    v9 = t0(a4, Infinity, a4, -57479, Math);
FuzzerInjectionPoint(7);
    } catch (e) {}
FuzzerInjectionPoint(8);
    v9 instanceof WeakMap;
FuzzerInjectionPoint(9);
    const v11 = v7 >= Infinity;
FuzzerInjectionPoint(10);
    let v12 = new WebAssembly.Memory({ initial: 5, address: 'i32' });
FuzzerInjectionPoint(11);
    v11 || v11;
FuzzerInjectionPoint(12);
    return WeakMap;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);