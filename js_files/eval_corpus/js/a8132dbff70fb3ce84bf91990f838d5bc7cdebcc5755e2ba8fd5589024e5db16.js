
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
let v2 = C0 === "function";
FuzzerInjectionPoint(4);
const v4 = new WeakSet();
FuzzerInjectionPoint(5);
let v5;
FuzzerInjectionPoint(6);
try { v5 = v4.delete(C0); } catch (e) {}
FuzzerInjectionPoint(7);
function f6() {
FuzzerInjectionPoint(8);
    const v7 = !v5;
FuzzerInjectionPoint(9);
    v2 = v7;
FuzzerInjectionPoint(10);
    return v7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
%PrepareFunctionForOptimization(f6);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(14);
f6();