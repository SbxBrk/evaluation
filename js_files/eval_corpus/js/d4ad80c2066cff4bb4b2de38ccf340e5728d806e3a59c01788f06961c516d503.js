
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(2);
const v6 = new Int16Array(v5);
FuzzerInjectionPoint(3);
function f7(a8) {
FuzzerInjectionPoint(4);
    const v10 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(5);
    return v10;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f7[Symbol.species] = f7;
FuzzerInjectionPoint(8);
v6.constructor = f7;
FuzzerInjectionPoint(9);
v6.slice();
FuzzerInjectionPoint(10);