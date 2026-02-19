
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Int32Array[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(5);
Int32Array.numberingSystem = Int32Array;
FuzzerInjectionPoint(6);
(6).toLocaleString("number", Int32Array);
FuzzerInjectionPoint(7);