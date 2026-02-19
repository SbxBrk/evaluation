
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Array(a2);
FuzzerInjectionPoint(3);
    try { v5.findIndex(v5); } catch (e) {}
FuzzerInjectionPoint(4);
    function f7(a8, a9) {
FuzzerInjectionPoint(5);
        return { __proto__: v5 };
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f0();
FuzzerInjectionPoint(10);
f0(f0, f0, v11);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(v11, v11, f0);
FuzzerInjectionPoint(13);