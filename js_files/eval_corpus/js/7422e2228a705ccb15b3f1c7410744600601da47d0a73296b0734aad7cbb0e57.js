
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f6(a7, a8) {
FuzzerInjectionPoint(3);
        const v10 = ("undefined").constructor.fromCharCode(-12);
FuzzerInjectionPoint(4);
        v10.localeCompare(v10);
FuzzerInjectionPoint(5);
        return a3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(8);
    return f6("undefined", -12);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v13 = f1();
FuzzerInjectionPoint(11);
f1(-12, v13, v13);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);