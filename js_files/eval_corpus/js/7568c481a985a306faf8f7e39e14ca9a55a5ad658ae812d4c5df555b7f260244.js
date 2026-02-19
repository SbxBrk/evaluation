
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        Math.expm1(v1.length);
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(7);
    f3();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);