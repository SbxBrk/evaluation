
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -812756791 % -812756791;
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    ("pop").charCodeAt(v1);
FuzzerInjectionPoint(4);
    return a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);