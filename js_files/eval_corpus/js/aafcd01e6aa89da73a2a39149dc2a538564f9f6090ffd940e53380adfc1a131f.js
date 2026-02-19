
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    undefined = f1;
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v3 = f0();
FuzzerInjectionPoint(9);
function f4(a5) {
FuzzerInjectionPoint(10);
    return f0();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4(v3);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f4(f0);
FuzzerInjectionPoint(15);