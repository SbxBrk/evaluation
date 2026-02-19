
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        Int32Array.d = 0.6718711414846802;
FuzzerInjectionPoint(4);
        return Int32Array;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(7);
    return f2();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);