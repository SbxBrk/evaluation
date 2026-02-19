
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1368, { maxByteLength: 1856838901 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
const v7 = {};
FuzzerInjectionPoint(4);
function f8(a9) {
FuzzerInjectionPoint(5);
    const v11 = new Date();
FuzzerInjectionPoint(6);
    v6.includes(v11.setFullYear(a9, 1368, a9));
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v7, "d", { configurable: true, enumerable: true, set: f8 });
FuzzerInjectionPoint(10);
v7.d = v7;
FuzzerInjectionPoint(11);