
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    const v9 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(4);
    const v10 = new Float64Array(v9);
FuzzerInjectionPoint(5);
    return v10;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2[Symbol.species] = f2;
FuzzerInjectionPoint(8);
v1.constructor = f2;
FuzzerInjectionPoint(9);
v1.filter(BigUint64Array);
FuzzerInjectionPoint(10);