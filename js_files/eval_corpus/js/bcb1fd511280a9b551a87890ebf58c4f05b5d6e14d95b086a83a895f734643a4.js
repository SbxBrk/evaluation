
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v2 = -1.0;
FuzzerInjectionPoint(3);
    v2--;
FuzzerInjectionPoint(4);
    v2--;
FuzzerInjectionPoint(5);
    const v6 = BigInt(v2);
FuzzerInjectionPoint(6);
    return ~v6 % v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f0();
FuzzerInjectionPoint(9);
f0(f0);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v9);
FuzzerInjectionPoint(12);