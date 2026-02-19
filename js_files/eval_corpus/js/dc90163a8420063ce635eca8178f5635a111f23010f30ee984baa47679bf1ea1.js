
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint16Array[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(5);
this.console.timeStamp(Uint16Array);
FuzzerInjectionPoint(6);