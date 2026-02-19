
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v7 = Math.log2([536870912,4] >> 45324) >>> -1804444577;
FuzzerInjectionPoint(3);
    v7 * v7;
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1());
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);