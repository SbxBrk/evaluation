
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Intl;
FuzzerInjectionPoint(2);
const v2 = v1.v8BreakIterator(v1, this, v1);
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const t3 = (1).constructor;
FuzzerInjectionPoint(5);
    t3(v2);
FuzzerInjectionPoint(6);
    return f3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f3();
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(11);
v7();
FuzzerInjectionPoint(12);