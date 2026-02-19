
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = {};
FuzzerInjectionPoint(3);
    const v5 = /\11/msgiy;
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        eval(undefined(v5));
FuzzerInjectionPoint(6);
        return a2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    `bigint${v4}-2${v4}x4Mx`;
FuzzerInjectionPoint(9);
    return v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v13 = f0(f0, f0(f0, f0, f0), f0);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(f0, f0, v13);
FuzzerInjectionPoint(14);