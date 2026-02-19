
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = BigInt(-1.0);
FuzzerInjectionPoint(3);
    let v4 = v3 ^ v3;
FuzzerInjectionPoint(4);
    v4--;
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = f0();
FuzzerInjectionPoint(8);
v6();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
v6();
FuzzerInjectionPoint(11);