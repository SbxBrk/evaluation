
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    return 255;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Int8Array[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(5);
const v11 = new SharedArrayBuffer(64, { maxByteLength: 1427961924 });
FuzzerInjectionPoint(6);
const v12 = new BigInt64Array(v11);
FuzzerInjectionPoint(7);
v12.indexOf(0n, Int8Array);
FuzzerInjectionPoint(8);