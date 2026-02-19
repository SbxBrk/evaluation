
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = Math.log2([536870912,4] >> 45324);
FuzzerInjectionPoint(3);
    v5 >>> v5;
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
const v8 = f0();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(9);
v8();
FuzzerInjectionPoint(10);