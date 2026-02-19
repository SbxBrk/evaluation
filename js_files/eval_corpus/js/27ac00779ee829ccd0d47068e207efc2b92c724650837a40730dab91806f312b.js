
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array();
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    ("4294967297").endsWith(a6);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f3();
FuzzerInjectionPoint(6);
f3();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);