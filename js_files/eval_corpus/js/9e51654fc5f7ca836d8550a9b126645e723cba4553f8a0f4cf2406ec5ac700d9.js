
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [a2,a2];
FuzzerInjectionPoint(3);
    let v5;
FuzzerInjectionPoint(4);
    try { v5 = v4.filter(); } catch (e) {}
FuzzerInjectionPoint(5);
    return v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = f0();
FuzzerInjectionPoint(8);
f0(v6, v6, v6);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);