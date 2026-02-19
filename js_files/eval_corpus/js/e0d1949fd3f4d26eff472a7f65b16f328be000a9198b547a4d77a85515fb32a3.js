
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        Math.abs(-5.918996314904348);
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(6);
    f3();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
class C11 {

}