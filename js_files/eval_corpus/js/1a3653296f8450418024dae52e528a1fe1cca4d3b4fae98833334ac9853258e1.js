
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(2);
    function f8(a9) {
FuzzerInjectionPoint(3);
        new Uint8Array(1);
FuzzerInjectionPoint(4);
        new Int16Array(116);
FuzzerInjectionPoint(5);
        return Int32Array;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Object.defineProperty(a6, "d", { set: f8 });
FuzzerInjectionPoint(8);
    a6.d = a7;
FuzzerInjectionPoint(9);
    return 4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f4(4, f4);
FuzzerInjectionPoint(12);
f4(Int32Array, Int32Array);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(14);
f4(Set, BigInt64Array);
FuzzerInjectionPoint(15);