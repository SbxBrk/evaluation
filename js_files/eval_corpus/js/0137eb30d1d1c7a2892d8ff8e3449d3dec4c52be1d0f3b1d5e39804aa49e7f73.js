
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v2 = -1.0;
FuzzerInjectionPoint(3);
    const v3 = v2 >>> v2;
FuzzerInjectionPoint(4);
    v2++;
FuzzerInjectionPoint(5);
    BigInt(v3);
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0(f0);
FuzzerInjectionPoint(9);
const v8 = f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v8);
FuzzerInjectionPoint(12);