
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v6 = Math.floor(undefined);
FuzzerInjectionPoint(3);
    v6--;
FuzzerInjectionPoint(4);
    const v9 = Math.log1p(1e-15);
FuzzerInjectionPoint(5);
    const v11 = new Uint8ClampedArray(v6, a1, a1);
FuzzerInjectionPoint(6);
    v11.includes(v9);
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);