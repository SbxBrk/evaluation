
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Map.prototype;
FuzzerInjectionPoint(3);
    let v6;
FuzzerInjectionPoint(4);
    try { v6 = v5.has(a1); } catch (e) {}
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f0();
FuzzerInjectionPoint(8);
const v8 = f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v7, f0, v8);
FuzzerInjectionPoint(11);