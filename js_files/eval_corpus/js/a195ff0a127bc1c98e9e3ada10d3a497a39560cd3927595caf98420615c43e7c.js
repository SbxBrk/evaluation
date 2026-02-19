
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = new SharedArrayBuffer(491);
FuzzerInjectionPoint(3);
    const v8 = new Uint8ClampedArray(v6);
FuzzerInjectionPoint(4);
    v8[461] = a3;
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f0(f0, f0, f0);
FuzzerInjectionPoint(8);
const v10 = f0(f0, f0, v9);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v10, v10, v9);
FuzzerInjectionPoint(11);