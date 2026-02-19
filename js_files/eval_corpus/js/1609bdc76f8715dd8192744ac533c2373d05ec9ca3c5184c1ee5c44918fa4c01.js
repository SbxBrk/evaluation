
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const t1 = "p";
FuzzerInjectionPoint(3);
    t1[a4] /= 2104917995;
FuzzerInjectionPoint(4);
    function f7(a8) {
FuzzerInjectionPoint(5);
        return a8;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    this.onmessage = f7;
FuzzerInjectionPoint(8);
    return 2104917995;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f1();
FuzzerInjectionPoint(11);
const v10 = f1(f1, v9, 2104917995);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(v10, 2104917995, v9);
FuzzerInjectionPoint(14);