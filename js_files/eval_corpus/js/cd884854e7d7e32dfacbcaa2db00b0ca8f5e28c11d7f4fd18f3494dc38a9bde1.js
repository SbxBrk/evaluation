
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-1081297551];
FuzzerInjectionPoint(2);
Object.defineProperty(v2, 6, { enumerable: true, value: 135641.18657682347 });
FuzzerInjectionPoint(3);
const v7 = new SharedArrayBuffer(2459, { maxByteLength: 2459 });
FuzzerInjectionPoint(4);
const v8 = new Uint16Array(v7);
FuzzerInjectionPoint(5);
for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(6);
    Array(2459).concat(v2);
FuzzerInjectionPoint(7);
    v2.__proto__ = v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);