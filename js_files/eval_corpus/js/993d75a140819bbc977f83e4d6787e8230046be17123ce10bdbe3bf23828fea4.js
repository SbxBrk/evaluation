
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    a5.d = a5;
FuzzerInjectionPoint(3);
    function f7(a8) {
FuzzerInjectionPoint(4);
        return a4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Object.defineProperty(a5, "d", { set: f7 });
FuzzerInjectionPoint(7);
    return BigInt64Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3(Int32Array, Int32Array);
FuzzerInjectionPoint(10);
f3(Set, BigInt64Array);
FuzzerInjectionPoint(11);