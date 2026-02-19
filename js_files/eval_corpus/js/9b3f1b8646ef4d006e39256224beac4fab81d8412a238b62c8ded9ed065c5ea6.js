
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v5 = new BigUint64Array(a3);
FuzzerInjectionPoint(3);
    const v7 = v5--;
FuzzerInjectionPoint(4);
    v7 << v7;
FuzzerInjectionPoint(5);
    const v9 = Math.max(v7);
FuzzerInjectionPoint(6);
    v9 / v9;
FuzzerInjectionPoint(7);
    return a1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f0();
FuzzerInjectionPoint(10);
const v12 = f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(v11, f0, v12);
FuzzerInjectionPoint(13);