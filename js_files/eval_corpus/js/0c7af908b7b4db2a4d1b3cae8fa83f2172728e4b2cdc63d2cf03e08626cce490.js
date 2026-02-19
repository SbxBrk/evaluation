
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    Object.defineProperty(arguments, 2484935978, { configurable: true, value: a2 });
FuzzerInjectionPoint(3);
    return arguments;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(f1(), 2484935978, { configurable: true, enumerable: true, value: -4.0 });
FuzzerInjectionPoint(6);