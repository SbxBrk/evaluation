
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = [-955253.7550065741];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return null;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.valueOf = f2;
FuzzerInjectionPoint(6);
const v3 = v1--;
FuzzerInjectionPoint(7);
const v8 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(8);
const v10 = new Uint32Array(v8);
FuzzerInjectionPoint(9);
v10.lastIndexOf(v3);
FuzzerInjectionPoint(10);