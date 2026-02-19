
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v8 = 9 - (BigUint64Array in Int32Array);
FuzzerInjectionPoint(3);
    const v9 = v8 + 9;
FuzzerInjectionPoint(4);
    Math.random();
FuzzerInjectionPoint(5);
    Math.expm1(v9);
FuzzerInjectionPoint(6);
    return v8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v12 = f2();
FuzzerInjectionPoint(9);
f2(v12, v12);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);