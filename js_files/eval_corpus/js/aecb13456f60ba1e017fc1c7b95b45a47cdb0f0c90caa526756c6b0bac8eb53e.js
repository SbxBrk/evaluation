
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v5 = new Uint8ClampedArray(7);
FuzzerInjectionPoint(3);
    return v5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Uint32Array.constructor = f2;
FuzzerInjectionPoint(6);
const t5 = Uint32Array.constructor;
FuzzerInjectionPoint(7);
const v7 = t5();
FuzzerInjectionPoint(8);
const v12 = new ArrayBuffer(1022, { maxByteLength: 268435456 });
FuzzerInjectionPoint(9);
const v13 = new Int16Array(v12);
FuzzerInjectionPoint(10);
v13.set(v7);
FuzzerInjectionPoint(11);