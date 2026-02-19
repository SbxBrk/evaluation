
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    return -1.2779929018738693e+308 >= Math.fround(a4);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1(f1, -1.2779929018738693e+308, f1);
FuzzerInjectionPoint(5);
f1();
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);