
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    return 6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
SharedArrayBuffer[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(8);
const v8 = new SharedArrayBuffer(159);
FuzzerInjectionPoint(9);
const v10 = new Int16Array(v8, f0, SharedArrayBuffer);
FuzzerInjectionPoint(10);
new Uint8Array(v10);
FuzzerInjectionPoint(11);