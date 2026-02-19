
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    return Uint8Array;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
    let v9 = a6 & a6;
FuzzerInjectionPoint(6);
    v9--;
FuzzerInjectionPoint(7);
    const v12 = Math.max(v9, v9);
FuzzerInjectionPoint(8);
    f1 % v12;
FuzzerInjectionPoint(9);
    return v12;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v15 = f5(f1, f5(Uint8Array), f5);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(13);
f5(f1, Uint8Array, v15);
FuzzerInjectionPoint(14);