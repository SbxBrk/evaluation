
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(2);
const v7 = new Int16Array(v6);
FuzzerInjectionPoint(3);
function f8(a9) {
FuzzerInjectionPoint(4);
    const v14 = new SharedArrayBuffer(1622, { maxByteLength: 2524 });
FuzzerInjectionPoint(5);
    const v15 = new Float64Array(v14);
FuzzerInjectionPoint(6);
    return v15;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f8[Symbol.species] = f8;
FuzzerInjectionPoint(9);
v7.constructor = f8;
FuzzerInjectionPoint(10);
v7.slice();
FuzzerInjectionPoint(11);