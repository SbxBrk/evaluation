
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1081297551];
FuzzerInjectionPoint(2);
Object.defineProperty(v1, 6, { enumerable: true, value: 135641.18657682347 });
FuzzerInjectionPoint(3);
const v6 = new SharedArrayBuffer(2459, { maxByteLength: 2459 });
FuzzerInjectionPoint(4);
const v8 = new Uint8Array(v6);
FuzzerInjectionPoint(5);
for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(6);
    Array().concat(v1);
FuzzerInjectionPoint(7);
    v1.__proto__ = v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);