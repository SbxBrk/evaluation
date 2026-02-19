
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return 4096;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint16Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(5);
Float32Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(6);
const v9 = Uint16Array * Float32Array;
FuzzerInjectionPoint(7);
for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(8);
    new Float32Array(v9);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);