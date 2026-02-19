
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    function f6(a7) {
FuzzerInjectionPoint(5);
        -(6n != a7 ? 6n : a7);
FuzzerInjectionPoint(6);
        return a5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f6(C0);
FuzzerInjectionPoint(9);
    return f6();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2(f2, 6n, f2);
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();