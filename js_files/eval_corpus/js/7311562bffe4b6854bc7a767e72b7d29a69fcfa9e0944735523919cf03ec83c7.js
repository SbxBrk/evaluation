
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = Array.fromAsync([-1.0]);
FuzzerInjectionPoint(3);
    v6.finally();
FuzzerInjectionPoint(4);
    v6.constructor = f0;
FuzzerInjectionPoint(5);
    return v6.finally();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f0.call();
FuzzerInjectionPoint(8);
const v10 = f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v9, v10, f0);
FuzzerInjectionPoint(11);