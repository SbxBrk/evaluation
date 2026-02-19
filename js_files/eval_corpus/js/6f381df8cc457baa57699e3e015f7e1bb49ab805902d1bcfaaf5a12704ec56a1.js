
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f6(a7) {
FuzzerInjectionPoint(3);
        return Array;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return Array(BigInt64Array).map(f6);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C10 extends f1 {

}
FuzzerInjectionPoint(9);
new C10();
FuzzerInjectionPoint(10);
new C10();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();