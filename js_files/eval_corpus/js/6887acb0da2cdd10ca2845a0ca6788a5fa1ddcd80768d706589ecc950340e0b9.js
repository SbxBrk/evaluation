
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(2);
const v8 = new Float64Array(v7);
FuzzerInjectionPoint(3);
function f9(a10) {
FuzzerInjectionPoint(4);
    return 9007199254740990;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v8[Symbol.toPrimitive] = f9;
FuzzerInjectionPoint(7);
v8[17] = v8;
FuzzerInjectionPoint(8);
function f13() {
FuzzerInjectionPoint(9);
    return Int16Array;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v14 = f13.call(v7, f13, f9);
FuzzerInjectionPoint(12);
const v18 = new SharedArrayBuffer(125, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(13);
const v19 = new v14(v18);
FuzzerInjectionPoint(14);
v19.set(v8);
FuzzerInjectionPoint(15);