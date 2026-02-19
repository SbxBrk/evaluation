
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    async function* f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v6 = f2(f0, f0, f2);
FuzzerInjectionPoint(6);
    v6.b = v6;
FuzzerInjectionPoint(7);
    v6.return();
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const t9 = f0(f0);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(t9());
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);