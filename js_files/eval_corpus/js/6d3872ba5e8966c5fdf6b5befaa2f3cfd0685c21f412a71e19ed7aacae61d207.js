
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = a3 ^ Math;
FuzzerInjectionPoint(3);
    const v6 = Math.sign(v5);
FuzzerInjectionPoint(4);
    const v7 = v6 - v6;
FuzzerInjectionPoint(5);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    v5 - Math.cos(v7);
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = f0(f0, f0, f0);
FuzzerInjectionPoint(11);
const v12 = f0(f0, v11, v11);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v12, f0, v11);
FuzzerInjectionPoint(14);