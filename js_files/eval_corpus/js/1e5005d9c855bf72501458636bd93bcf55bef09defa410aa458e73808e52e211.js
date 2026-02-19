
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v3 = BigInt(-1.0);
FuzzerInjectionPoint(3);
    const v4 = v3--;
FuzzerInjectionPoint(4);
    let v5 = v4 ^ v4;
FuzzerInjectionPoint(5);
    v5--;
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
const v8 = f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
v8();
FuzzerInjectionPoint(12);