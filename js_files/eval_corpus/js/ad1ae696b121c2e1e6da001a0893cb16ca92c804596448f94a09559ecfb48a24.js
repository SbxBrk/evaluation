
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends F0 {

}
FuzzerInjectionPoint(6);
function f3(a4, a5) {
FuzzerInjectionPoint(7);
    function f6() {
FuzzerInjectionPoint(8);
        arguments[arguments];
FuzzerInjectionPoint(9);
        return a5;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f6(C2);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v10 = f3(f3, f3);
FuzzerInjectionPoint(14);
f3(C2, v10);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
f3(v10, C2);