
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [-15,-9007199254740990,-22017,4,-7206,-9];
FuzzerInjectionPoint(3);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
        new Set(a6);
FuzzerInjectionPoint(5);
        gc();
FuzzerInjectionPoint(6);
        v2.push(f3, gc, f0);
FuzzerInjectionPoint(7);
        return a1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f3(f0, a1, v2);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0(f0);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(f0);
FuzzerInjectionPoint(15);