
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v9 = ({ 105: 42762n })[105].constructor;
FuzzerInjectionPoint(3);
    let v10;
FuzzerInjectionPoint(4);
    try { v10 = v9.asUintN(16, __proto__); } catch (e) {}
FuzzerInjectionPoint(5);
    v10 * v10;
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v12 = f0();
FuzzerInjectionPoint(9);
const v13 = f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v13, v12, f0);
FuzzerInjectionPoint(12);