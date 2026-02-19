
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = BigInt(1.0);
FuzzerInjectionPoint(3);
    return ~v4 % v4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0(f0);
FuzzerInjectionPoint(6);
const v8 = f0(f0);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
f0(v8);
FuzzerInjectionPoint(9);