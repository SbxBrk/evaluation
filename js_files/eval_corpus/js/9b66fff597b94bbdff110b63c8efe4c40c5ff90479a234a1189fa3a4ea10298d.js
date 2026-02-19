
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        (typeof a4).small();
FuzzerInjectionPoint(4);
        return "NEGATIVE_INFINITY";
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f2(f2, "NEGATIVE_INFINITY");
FuzzerInjectionPoint(7);
    return f2();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);