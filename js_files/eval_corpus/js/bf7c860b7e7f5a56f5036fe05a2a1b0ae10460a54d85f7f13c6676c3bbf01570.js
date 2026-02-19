
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const t1 = this.Intl.Collator;
FuzzerInjectionPoint(3);
    const v7 = t1();
FuzzerInjectionPoint(4);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
        a9.d;
FuzzerInjectionPoint(6);
        return f0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f8.d = v7;
FuzzerInjectionPoint(9);
    return f8(f8);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v14 = f0();
FuzzerInjectionPoint(12);
const v15 = f0(v14, v14, v14);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v14, v15, f0);
FuzzerInjectionPoint(15);