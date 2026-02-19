
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-5,1073741824,-9223372036854775807,9007199254740991,1073741824,9007199254740990,1230364154,-4294967295,10788];
FuzzerInjectionPoint(2);
const v3 = [-1081297551];
FuzzerInjectionPoint(3);
v3[2459] = v0;
FuzzerInjectionPoint(4);
const v7 = new SharedArrayBuffer(2387, { maxByteLength: 2459 });
FuzzerInjectionPoint(5);
const v8 = new BigUint64Array(v7);
FuzzerInjectionPoint(6);
for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(7);
    Array(v10).concat(v3);
FuzzerInjectionPoint(8);
    v3.__proto__ = v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);