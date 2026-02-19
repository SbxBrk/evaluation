
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(2);
const v7 = new Uint32Array(v5);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    return Int16Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f8.call();
FuzzerInjectionPoint(7);
const v13 = new SharedArrayBuffer(125, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(8);
const v14 = new v9(v13);
FuzzerInjectionPoint(9);
v14.set(v7);
FuzzerInjectionPoint(10);