
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    let v6 = ~BigUint64Array;
FuzzerInjectionPoint(3);
    v6--;
FuzzerInjectionPoint(4);
    const v9 = Math.min(1542698282, v6);
FuzzerInjectionPoint(5);
    v9 != v9;
FuzzerInjectionPoint(6);
    return a5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(1542698282, BigUint64Array, 1542698282);
FuzzerInjectionPoint(9);
const v12 = f2();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
f2(1542698282, f2, v12);
FuzzerInjectionPoint(12);