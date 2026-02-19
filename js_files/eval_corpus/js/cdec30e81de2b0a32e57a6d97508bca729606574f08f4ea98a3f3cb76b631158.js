
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v6);
FuzzerInjectionPoint(3);
v7[17] = v7;
FuzzerInjectionPoint(4);
function f8() {
FuzzerInjectionPoint(5);
    return Int16Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f8.call(Int16Array);
FuzzerInjectionPoint(8);
const v13 = new SharedArrayBuffer(125, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(9);
const v14 = new v9(v13);
FuzzerInjectionPoint(10);
v14.set(v7);
FuzzerInjectionPoint(11);