
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const v7 = new SharedArrayBuffer(4);
FuzzerInjectionPoint(5);
    const v9 = new DataView(v7);
FuzzerInjectionPoint(6);
    v9.setFloat32(a1, a2);
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f0();
FuzzerInjectionPoint(10);
f0(v11, v11, f0);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(v11, v11, f0);
FuzzerInjectionPoint(13);