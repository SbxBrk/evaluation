
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let [v6,v7,...v8] of `valueOf${{}}n`) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f0(f0, f0, f0);
FuzzerInjectionPoint(7);
const v10 = f0();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v10, v10, v9);
FuzzerInjectionPoint(10);