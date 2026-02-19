
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    `bigint${Math}b${C4}boolean`;
FuzzerInjectionPoint(5);
    function f7(a8, a9, a10, a11) {
FuzzerInjectionPoint(6);
        return a11;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const t7 = {};
FuzzerInjectionPoint(9);
    t7.defineProperty = f7;
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
const v14 = f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v14, f0, v14);