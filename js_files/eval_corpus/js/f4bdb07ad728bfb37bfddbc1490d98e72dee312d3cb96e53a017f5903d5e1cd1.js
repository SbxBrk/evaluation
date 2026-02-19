
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return -2147483647;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    arguments.b = arguments;
FuzzerInjectionPoint(6);
    function f5(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
        a7(f3, a6);
FuzzerInjectionPoint(8);
        try { a9(-2147483647, f3, f3, arguments); } catch (e) {}
FuzzerInjectionPoint(9);
        return arguments;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f5(f5, f5);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1(-2147483647);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1(f1);
FuzzerInjectionPoint(17);