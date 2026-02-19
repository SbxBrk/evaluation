
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return ("63515").constructor.fromCodePoint("63515");
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(Uint8ClampedArray, Symbol.toPrimitive, { configurable: true, enumerable: true, value: f1 });
FuzzerInjectionPoint(5);
constructor().parseInt(Uint8ClampedArray, 13);
FuzzerInjectionPoint(6);