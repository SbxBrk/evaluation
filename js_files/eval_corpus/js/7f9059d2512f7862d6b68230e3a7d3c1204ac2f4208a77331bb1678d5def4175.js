
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6, a7) {
FuzzerInjectionPoint(3);
        a7 / a7;
FuzzerInjectionPoint(4);
        return a6;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v9 = new f5(-14335n, a2);
FuzzerInjectionPoint(7);
    v9.constructor(v9, -14335n);
FuzzerInjectionPoint(8);
    return -14335n;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
const v12 = f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(f0, v12, v12);
FuzzerInjectionPoint(14);