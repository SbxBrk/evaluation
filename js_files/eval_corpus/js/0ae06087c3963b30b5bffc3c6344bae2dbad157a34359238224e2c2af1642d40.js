
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
        return arguments;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f4();
FuzzerInjectionPoint(8);
    (-2444n).toLocaleString();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(13);
f3();