
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return Array(f5.length).filter(f5);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C10 extends f0 {

}
FuzzerInjectionPoint(9);
new C10();
FuzzerInjectionPoint(10);
new C10();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();