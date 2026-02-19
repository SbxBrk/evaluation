
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    ("minor")[4];
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        return [f3];
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v5 = f3();
FuzzerInjectionPoint(7);
    function f6(a7, a8) {
FuzzerInjectionPoint(8);
        %OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(9);
        return f0;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return "minor";
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);