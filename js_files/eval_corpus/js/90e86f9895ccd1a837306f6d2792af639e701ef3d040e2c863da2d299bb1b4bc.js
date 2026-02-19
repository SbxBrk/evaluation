
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(257, { maxByteLength: 795 });
FuzzerInjectionPoint(2);
const v6 = new BigInt64Array(v5);
FuzzerInjectionPoint(3);
const v9 = [2,5,-13,1,13,-4294967295,268435440,4294967297];
FuzzerInjectionPoint(4);
for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(5);
    const v11 = Array(v10);
FuzzerInjectionPoint(6);
    v9[3127] = v10;
FuzzerInjectionPoint(7);
    v11.concat(v9);
FuzzerInjectionPoint(8);
    v9.__proto__ = v6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);