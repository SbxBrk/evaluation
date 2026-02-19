
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakSet();
FuzzerInjectionPoint(2);
let v2;
FuzzerInjectionPoint(3);
try { v2 = v1.delete(v1); } catch (e) {}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    v2 | !v2;
FuzzerInjectionPoint(6);
    return f3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
%PrepareFunctionForOptimization(f3);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);