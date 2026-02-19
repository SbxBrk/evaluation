
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = new Uint32Array(257);
FuzzerInjectionPoint(3);
    BigInt64Array[1873] = BigInt64Array;
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        return v3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    let v6 = undefined;
FuzzerInjectionPoint(8);
    [v6,f5,...BigInt64Array] = f5();
FuzzerInjectionPoint(9);
    return 257;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);