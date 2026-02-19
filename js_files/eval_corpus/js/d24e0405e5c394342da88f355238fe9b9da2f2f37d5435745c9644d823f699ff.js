
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(2);
function f6(a7) {
FuzzerInjectionPoint(3);
    const v10 = new Uint8ClampedArray(4024);
FuzzerInjectionPoint(4);
    return v10[0];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Symbol[Symbol.toPrimitive] = f6;
FuzzerInjectionPoint(7);
v4[Symbol] = Date;
FuzzerInjectionPoint(8);
new Uint8Array(1508291453);
FuzzerInjectionPoint(9);