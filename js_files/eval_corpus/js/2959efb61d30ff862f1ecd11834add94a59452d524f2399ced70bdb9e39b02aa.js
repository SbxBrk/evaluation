
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    try { a5.toString(a5); } catch (e) {}
FuzzerInjectionPoint(3);
    for (const v7 in a5) {
FuzzerInjectionPoint(4);
        v7.substr(a4, a4);
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return Int32Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(f2, BigUint64Array, Int32Array);
FuzzerInjectionPoint(9);
const v11 = f2(BigUint64Array, Int32Array, "23967842");
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
f2(v11, f2, BigUint64Array);
FuzzerInjectionPoint(12);