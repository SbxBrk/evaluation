
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = ([-1.6569100294004997]).flat();
FuzzerInjectionPoint(3);
    try { v5.find(a1); } catch (e) {}
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f0();
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(f0, v7, f0);
FuzzerInjectionPoint(10);