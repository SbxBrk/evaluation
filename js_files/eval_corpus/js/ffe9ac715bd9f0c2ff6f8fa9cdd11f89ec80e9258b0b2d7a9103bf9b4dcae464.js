
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -1.0;
FuzzerInjectionPoint(3);
    v1--;
FuzzerInjectionPoint(4);
    const v4 = BigInt(v1);
FuzzerInjectionPoint(5);
    let v5 = v4 | v4;
FuzzerInjectionPoint(6);
    v5--;
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v7 = f0();
FuzzerInjectionPoint(10);
v7();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
v7();
FuzzerInjectionPoint(13);