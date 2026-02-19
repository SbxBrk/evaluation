
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v5 = 2147483647;
FuzzerInjectionPoint(3);
    const v6 = v5--;
FuzzerInjectionPoint(4);
    return (v6 / -6057) << v6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f0();
FuzzerInjectionPoint(7);
const v10 = f0(v9, v9, f0);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v9, v10, v9);
FuzzerInjectionPoint(10);