
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(3);
        function f5(a6) {
FuzzerInjectionPoint(4);
            Date(BigUint64Array, Date, Date, undefined, BigUint64Array, BigUint64Array, {}, BigUint64Array, Uint8Array);
FuzzerInjectionPoint(5);
            return a6;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f5(BigUint64Array);
FuzzerInjectionPoint(8);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return undefined;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);