
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C6 {

    }
FuzzerInjectionPoint(4);
    try { C6(11, -26520, C6, ...11); } catch (e) {}
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f0(f0, f0, f0);
FuzzerInjectionPoint(8);
const v9 = f0(f0, f0, v8);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(f0, v8, v9);