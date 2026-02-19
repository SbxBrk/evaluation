
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return this.console.trace();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f2("symbol");
FuzzerInjectionPoint(5);
f2();
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(7);
f2(99);
FuzzerInjectionPoint(8);