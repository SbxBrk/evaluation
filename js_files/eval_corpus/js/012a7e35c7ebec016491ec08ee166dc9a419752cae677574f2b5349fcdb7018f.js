
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-1081297551];
FuzzerInjectionPoint(2);
v2[536870887] = SharedArrayBuffer;
FuzzerInjectionPoint(3);
const v6 = new SharedArrayBuffer(0, { maxByteLength: 2459 });
FuzzerInjectionPoint(4);
const v7 = new Float32Array(v6);
FuzzerInjectionPoint(5);
for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(6);
    Array(v9).concat(v2);
FuzzerInjectionPoint(7);
    v2.__proto__ = v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);