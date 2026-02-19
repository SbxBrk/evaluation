
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
SharedArrayBuffer[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(8);
SharedArrayBuffer[0] = SharedArrayBuffer;
FuzzerInjectionPoint(9);
const v10 = new SharedArrayBuffer(159, { maxByteLength: "4294967297" });
FuzzerInjectionPoint(10);
const v12 = new Int16Array(v10);
FuzzerInjectionPoint(11);
try { v12.set(SharedArrayBuffer); } catch (e) {}
FuzzerInjectionPoint(12);