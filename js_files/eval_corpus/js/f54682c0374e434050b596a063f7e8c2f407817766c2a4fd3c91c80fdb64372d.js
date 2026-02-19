
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl;
FuzzerInjectionPoint(2);
const v3 = v2.Locale;
FuzzerInjectionPoint(3);
const v4 = new v3("object");
FuzzerInjectionPoint(4);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
    Array.apply(v4);
FuzzerInjectionPoint(6);
    return a6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = f5();
FuzzerInjectionPoint(9);
f5(v11, f5, v11);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(11);
f5(v4, v2, v3);
FuzzerInjectionPoint(12);