
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(3538, { maxByteLength: 10000 });
FuzzerInjectionPoint(2);
const v6 = new Uint16Array(v4);
FuzzerInjectionPoint(3);
const v7 = {};
FuzzerInjectionPoint(4);
function f8(a9) {
FuzzerInjectionPoint(5);
    v6.fill(a9);
FuzzerInjectionPoint(6);
    return Uint16Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v7, 0, { configurable: true, set: f8 });
FuzzerInjectionPoint(9);
for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(10);
    v7["p" >> v11] = v11;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);