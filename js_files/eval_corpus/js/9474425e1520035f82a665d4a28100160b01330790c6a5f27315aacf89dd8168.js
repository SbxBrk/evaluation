
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v4 = 151 / 151;
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        Uint32Array[v4] = 42540;
FuzzerInjectionPoint(5);
        return f1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const t6 = f5.bind(f5);
FuzzerInjectionPoint(8);
    t6();
FuzzerInjectionPoint(9);
    return f5();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const t10 = f1();
FuzzerInjectionPoint(12);
t10();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);