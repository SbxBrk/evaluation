
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Intl.DurationFormat;
FuzzerInjectionPoint(2);
const v3 = new t0();
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return { __proto__: v3 };
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f4();
FuzzerInjectionPoint(7);
f4();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);