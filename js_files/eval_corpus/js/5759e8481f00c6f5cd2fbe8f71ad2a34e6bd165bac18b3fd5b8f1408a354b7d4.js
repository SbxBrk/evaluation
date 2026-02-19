
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl.Collator();
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(4);
        return f7;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f7(v2);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(v2, v2, f3);
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);