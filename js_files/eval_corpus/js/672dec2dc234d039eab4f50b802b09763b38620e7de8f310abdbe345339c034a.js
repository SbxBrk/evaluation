
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Float64Array {

}
FuzzerInjectionPoint(3);
const v7 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(4);
const v8 = new Uint8ClampedArray(v7);
FuzzerInjectionPoint(5);
v8.constructor = C1;
FuzzerInjectionPoint(6);
v8.slice();