
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    let v5;
FuzzerInjectionPoint(3);
    try { v5 = ("function").slice(); } catch (e) {}
FuzzerInjectionPoint(4);
    const v7 = 4294967297 / v5;
FuzzerInjectionPoint(5);
    try { v5("xvnXh", v7); } catch (e) {}
FuzzerInjectionPoint(6);
    return "function";
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f0();
FuzzerInjectionPoint(9);
f0(v9, v9);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(f0, f0);
FuzzerInjectionPoint(12);