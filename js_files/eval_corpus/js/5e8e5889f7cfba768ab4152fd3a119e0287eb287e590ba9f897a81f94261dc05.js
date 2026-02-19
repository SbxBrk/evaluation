
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    v0 * v0;
FuzzerInjectionPoint(3);
    const v5 = new Uint32Array(3127);
FuzzerInjectionPoint(4);
    const v6 = v5.join(BigUint64Array);
FuzzerInjectionPoint(5);
    v6.replace(BigUint64Array, v6);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
for (let v11 = 0; v11 < 10; v11++) {
FuzzerInjectionPoint(8);
    WeakMap["p"] = v11;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new Uint16Array(530781784);
FuzzerInjectionPoint(11);
WeakMap[WeakMap] -= 530781784;
FuzzerInjectionPoint(12);