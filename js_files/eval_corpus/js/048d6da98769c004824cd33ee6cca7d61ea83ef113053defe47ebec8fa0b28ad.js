
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 9;
FuzzerInjectionPoint(3);
    v4--;
FuzzerInjectionPoint(4);
    const v7 = new Uint8Array(a1);
FuzzerInjectionPoint(5);
    a2 instanceof a1;
FuzzerInjectionPoint(6);
    v7[268435441] %= v4;
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = f0(f0);
FuzzerInjectionPoint(10);
f0(v9, v9);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(f0);
FuzzerInjectionPoint(13);