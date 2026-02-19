
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    BigInt64Array instanceof Int8Array;
FuzzerInjectionPoint(3);
    function f4(a5) {
FuzzerInjectionPoint(4);
        return f4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v7 = Array(Array);
FuzzerInjectionPoint(7);
    function f8(a9) {
FuzzerInjectionPoint(8);
        return v7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return Array;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);