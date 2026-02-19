
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10; i3; --i3) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v11 = new Float32Array(8);
FuzzerInjectionPoint(4);
function f12(a13, a14) {
FuzzerInjectionPoint(5);
    return -1000000000000.0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v11.valueOf = f12;
FuzzerInjectionPoint(8);
v11[4] = v11;
FuzzerInjectionPoint(9);
const v21 = new ArrayBuffer(1022, { maxByteLength: 268435456 });
FuzzerInjectionPoint(10);
const v22 = new Int16Array(v21);
FuzzerInjectionPoint(11);
v22.set(v11);
FuzzerInjectionPoint(12);