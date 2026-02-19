
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(2);
    const v10 = [a6,a6,a6,a6,a6];
FuzzerInjectionPoint(3);
    `number${Reflect.apply(("object").concat, a8, v10).startsWith(a6)}object`;
FuzzerInjectionPoint(4);
    return BigUint64Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v15 = f5(3916, 512, BigUint64Array);
FuzzerInjectionPoint(7);
f5(v15, v15, Int8Array);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(9);
f5(v15, 512, 3916);
FuzzerInjectionPoint(10);