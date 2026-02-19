
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-1081297551];
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(0, { maxByteLength: 2459 });
FuzzerInjectionPoint(3);
const v7 = new Int32Array(v6);
FuzzerInjectionPoint(4);
for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(5);
    Array(16).concat(v2);
FuzzerInjectionPoint(6);
    v2.__proto__ = v7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);