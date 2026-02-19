
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f1.length;
FuzzerInjectionPoint(5);
function f5(a6) {
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
ArrayBuffer[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(9);
const v9 = {};
FuzzerInjectionPoint(10);
v9.maxByteLength = 2;
FuzzerInjectionPoint(11);
const v11 = new ArrayBuffer(2, v9);
FuzzerInjectionPoint(12);
try { new Uint16Array(v11, ArrayBuffer); } catch (e) {}
FuzzerInjectionPoint(13);