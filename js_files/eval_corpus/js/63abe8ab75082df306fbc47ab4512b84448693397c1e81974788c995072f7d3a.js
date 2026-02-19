
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = Array(a1);
FuzzerInjectionPoint(3);
    v6[79] = undefined;
FuzzerInjectionPoint(4);
    v6.indexOf();
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f0(f0, f0, f0);
FuzzerInjectionPoint(8);
f0(v8, v8, v8);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v8, f0, f0);
FuzzerInjectionPoint(11);