
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
        return a6;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    Array().map(f5);
FuzzerInjectionPoint(6);
    return Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C9 extends f0 {

}
FuzzerInjectionPoint(10);
new C9();
FuzzerInjectionPoint(11);
new C9();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();