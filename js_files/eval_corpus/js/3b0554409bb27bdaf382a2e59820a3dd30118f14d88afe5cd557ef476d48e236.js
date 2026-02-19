
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = -1073741824;
FuzzerInjectionPoint(3);
    v4--;
FuzzerInjectionPoint(4);
    const v7 = new Uint8Array();
FuzzerInjectionPoint(5);
    v7[268435441] %= v4;
FuzzerInjectionPoint(6);
    return Uint8Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);