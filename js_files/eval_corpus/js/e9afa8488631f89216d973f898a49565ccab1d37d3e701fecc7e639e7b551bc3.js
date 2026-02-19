
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = -2147483649;
FuzzerInjectionPoint(3);
    ++v4;
FuzzerInjectionPoint(4);
    const v7 = 1024 % v4;
FuzzerInjectionPoint(5);
    try { v7(); } catch (e) {}
FuzzerInjectionPoint(6);
    return v4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f0(f0, f0, f0);
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v9, v9, f0);
FuzzerInjectionPoint(12);