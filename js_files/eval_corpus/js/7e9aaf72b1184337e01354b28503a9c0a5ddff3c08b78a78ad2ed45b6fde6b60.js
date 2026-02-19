
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const t1 = Math.constructor;
FuzzerInjectionPoint(3);
    const v7 = t1("flags");
FuzzerInjectionPoint(4);
    function f8(a9) {
FuzzerInjectionPoint(5);
        return a3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Object.defineProperty(v7, "valueOf", { value: f8 });
FuzzerInjectionPoint(8);
    v7.valueOf(a3, f0);
FuzzerInjectionPoint(9);
    return v7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f0();
FuzzerInjectionPoint(12);
f0(v11, f0, v11);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);