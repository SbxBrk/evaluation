
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = f0.toString();
FuzzerInjectionPoint(5);
function f2(a3, a4) {
FuzzerInjectionPoint(6);
    ("function").startsWith(v1);
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v7 = f2(v1, f2);
FuzzerInjectionPoint(10);
f2(v7, v7);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);