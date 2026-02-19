
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v6);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    return Int16Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f8.call(1247228538);
FuzzerInjectionPoint(7);
const v12 = new ArrayBuffer(125, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(8);
const v13 = new v9(v12);
FuzzerInjectionPoint(9);
v13.set(v7);
FuzzerInjectionPoint(10);