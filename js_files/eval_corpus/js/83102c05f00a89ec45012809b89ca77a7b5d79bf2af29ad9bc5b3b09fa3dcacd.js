
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v4 = BigInt(-1.0);
FuzzerInjectionPoint(3);
    ~v4;
FuzzerInjectionPoint(4);
    const v6 = v4 % v4;
FuzzerInjectionPoint(5);
    v4--;
FuzzerInjectionPoint(6);
    return v6;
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