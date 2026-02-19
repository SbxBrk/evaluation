
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(6, { maxByteLength: 6 });
FuzzerInjectionPoint(2);
function f6(a7, a8) {
FuzzerInjectionPoint(3);
    return 40983;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v5[Symbol.toPrimitive] = f6;
FuzzerInjectionPoint(6);
try { new Int32Array(v5, v5); } catch (e) {}
FuzzerInjectionPoint(7);