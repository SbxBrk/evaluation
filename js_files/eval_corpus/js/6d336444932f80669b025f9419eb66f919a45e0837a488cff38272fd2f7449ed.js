
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 10000 };
FuzzerInjectionPoint(2);
const v4 = new ArrayBuffer(9, v2);
FuzzerInjectionPoint(3);
const v6 = new BigUint64Array(v4);
FuzzerInjectionPoint(4);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
    v6.length;
FuzzerInjectionPoint(6);
    return 9;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f7(10000, 10000, v2);
FuzzerInjectionPoint(9);
const v13 = f7();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(11);
f7(v13, f7, v13);
FuzzerInjectionPoint(12);