
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v7 = new ArrayBuffer(129, { maxByteLength: 256 });
FuzzerInjectionPoint(3);
    const v9 = new Uint16Array(v7);
FuzzerInjectionPoint(4);
    v9[23] = v9;
FuzzerInjectionPoint(5);
    return 256;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = f0(f0, f0);
FuzzerInjectionPoint(8);
const v11 = f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v11, v10);
FuzzerInjectionPoint(11);