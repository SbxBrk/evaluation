
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(2162, { maxByteLength: 2162 });
FuzzerInjectionPoint(2);
const v6 = new Uint16Array(v5);
FuzzerInjectionPoint(3);
function f7(a8, a9) {
FuzzerInjectionPoint(4);
    return v6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f7[Symbol.species] = f7;
FuzzerInjectionPoint(7);
const v14 = new Uint8Array(10);
FuzzerInjectionPoint(8);
v14.constructor = f7;
FuzzerInjectionPoint(9);
v14.slice();
FuzzerInjectionPoint(10);