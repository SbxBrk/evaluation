
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = new Float64Array();
FuzzerInjectionPoint(4);
const v4 = v2.entries().flatMap(C0);
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    new Proxy(v4, {});
FuzzerInjectionPoint(7);
    return Proxy;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
%PrepareFunctionForOptimization(f5);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(11);
f5();