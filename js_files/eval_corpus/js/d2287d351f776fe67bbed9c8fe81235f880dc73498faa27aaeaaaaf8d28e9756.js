
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return BigUint64Array;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f4(a5, a6) {
FuzzerInjectionPoint(6);
        f1 ||= Float64Array;
FuzzerInjectionPoint(7);
        return a5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v9 = Symbol.iterator;
FuzzerInjectionPoint(10);
    f1 = f4;
FuzzerInjectionPoint(11);
    f4(BigUint64Array, v9);
FuzzerInjectionPoint(12);
    f3[v9] = f4;
FuzzerInjectionPoint(13);
    const v11 = f3();
FuzzerInjectionPoint(14);
    try { new v11(f3); } catch (e) {}
FuzzerInjectionPoint(15);
    return a2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1(BigUint64Array, BigUint64Array, f1, BigUint64Array);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);