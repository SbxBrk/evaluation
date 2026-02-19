
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v10 = (9 - (BigUint64Array in Int32Array)) + 9;
FuzzerInjectionPoint(3);
    Math.random();
FuzzerInjectionPoint(4);
    Math.expm1(v10);
FuzzerInjectionPoint(5);
    return ("function").startsWith("function");
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v15 = f1(f1, f1, BigUint64Array);
FuzzerInjectionPoint(8);
f1(BigUint64Array, f1, v15);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(BigUint64Array, BigUint64Array, v15);
FuzzerInjectionPoint(11);