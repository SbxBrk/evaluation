
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 9;
FuzzerInjectionPoint(3);
    const v5 = v4--;
FuzzerInjectionPoint(4);
    const v7 = new Uint8Array(a2, v5, v5);
FuzzerInjectionPoint(5);
    v7[268435441] %= v4;
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v8 = f0(f0, f0, f0);
FuzzerInjectionPoint(9);
const v9 = f0(v8, v8, v8);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(f0, v9, f0);
FuzzerInjectionPoint(12);