
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    function f7() {
FuzzerInjectionPoint(3);
        return arguments;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f8(a9) {
FuzzerInjectionPoint(6);
        return 257;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    Object.defineProperty(arguments, 1, { configurable: true, enumerable: true, get: f7, set: f8 });
FuzzerInjectionPoint(9);
    return a4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
%PrepareFunctionForOptimization(f2);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(13);
f2(257, BigUint64Array);
FuzzerInjectionPoint(14);