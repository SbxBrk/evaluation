
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1081297551];
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(2459, { maxByteLength: 2459 });
FuzzerInjectionPoint(3);
const v7 = new Float64Array(v6);
FuzzerInjectionPoint(4);
for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(5);
    Array(2459).concat(v1);
FuzzerInjectionPoint(6);
    v1.__proto__ = v7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);