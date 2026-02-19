
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
        return `bigint${a5}-2${{}}x4Mx`;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v9 = f3();
FuzzerInjectionPoint(6);
    f3(v9, v9);
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f0();
FuzzerInjectionPoint(10);
const v12 = f0(v11, v11);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(f0, v12);
FuzzerInjectionPoint(13);