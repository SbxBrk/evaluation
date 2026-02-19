
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
d = 512;
FuzzerInjectionPoint(2);
d--;
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    const v5 = {};
FuzzerInjectionPoint(5);
    v5.b = d;
FuzzerInjectionPoint(6);
    return v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(f3());
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3(d);
FuzzerInjectionPoint(11);