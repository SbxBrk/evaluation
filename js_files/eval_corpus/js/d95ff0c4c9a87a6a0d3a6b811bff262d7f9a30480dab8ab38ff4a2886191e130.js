
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -1.0;
FuzzerInjectionPoint(3);
    v1++;
FuzzerInjectionPoint(4);
    const v4 = BigInt(v1);
FuzzerInjectionPoint(5);
    v4 | v4;
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v6 = f0();
FuzzerInjectionPoint(9);
v6();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
v6();
FuzzerInjectionPoint(12);