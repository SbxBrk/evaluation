
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
let v2 = [-955253.7550065741];
FuzzerInjectionPoint(4);
v2.toString = f0;
FuzzerInjectionPoint(5);
const v3 = v2--;
FuzzerInjectionPoint(6);
const v8 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(7);
const v9 = new Int8Array(v8);
FuzzerInjectionPoint(8);
v9.lastIndexOf(v3);
FuzzerInjectionPoint(9);