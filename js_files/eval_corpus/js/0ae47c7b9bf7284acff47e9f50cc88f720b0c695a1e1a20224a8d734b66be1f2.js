
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return ({ a: -4294967295 }).a;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f1();
FuzzerInjectionPoint(6);
    %OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(7);
    f1();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);