
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v2 = -1.0;
FuzzerInjectionPoint(3);
    v2++;
FuzzerInjectionPoint(4);
    const v5 = BigInt(v2);
FuzzerInjectionPoint(5);
    let v6 = v5 | v5;
FuzzerInjectionPoint(6);
    v6--;
FuzzerInjectionPoint(7);
    return BigInt;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);