
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -1.0;
FuzzerInjectionPoint(3);
    v1++;
FuzzerInjectionPoint(4);
    let v4 = BigInt(v1);
FuzzerInjectionPoint(5);
    const v5 = v4--;
FuzzerInjectionPoint(6);
    let v6 = v5 ^ v5;
FuzzerInjectionPoint(7);
    v6--;
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
const v9 = f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
v9();
FuzzerInjectionPoint(14);