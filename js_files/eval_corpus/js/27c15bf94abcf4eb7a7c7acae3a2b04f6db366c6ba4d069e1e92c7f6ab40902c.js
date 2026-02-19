
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(2);
    BigUint64Array.__defineGetter__(v1, BigUint64Array);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(5);
v3.parameters = BigUint64Array;
FuzzerInjectionPoint(6);
let v5 = new WebAssembly.Tag({parameters: []});
FuzzerInjectionPoint(7);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
    const v10 = a9.constructor;
FuzzerInjectionPoint(9);
    try { new v10(v3); } catch (e) {}
FuzzerInjectionPoint(10);
    return a8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f6(BigInt64Array, f6, v5);
FuzzerInjectionPoint(13);