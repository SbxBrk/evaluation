
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6, a7) {
FuzzerInjectionPoint(3);
        return a7 | a7;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v9 = new f5(a2, a2);
FuzzerInjectionPoint(6);
    v9.constructor(v9, -14335n);
FuzzerInjectionPoint(7);
    return a3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f0();
FuzzerInjectionPoint(10);
const v12 = f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(v11, v11, v12);
FuzzerInjectionPoint(13);