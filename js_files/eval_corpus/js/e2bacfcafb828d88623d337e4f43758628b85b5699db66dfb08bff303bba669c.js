
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1081297551];
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(2459, { maxByteLength: 2459 });
FuzzerInjectionPoint(3);
const v7 = new Int16Array(v6);
FuzzerInjectionPoint(4);
for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(5);
    Array(16).concat(v1);
FuzzerInjectionPoint(6);
    v1.__proto__ = v7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);