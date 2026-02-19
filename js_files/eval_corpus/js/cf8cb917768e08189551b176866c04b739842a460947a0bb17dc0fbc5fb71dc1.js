
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 3138881235 };
FuzzerInjectionPoint(2);
const v3 = new ArrayBuffer(3138881235, v2);
FuzzerInjectionPoint(3);
const v5 = new BigUint64Array(v3);
FuzzerInjectionPoint(4);
class C6 {

}
FuzzerInjectionPoint(6);
class C7 extends C6 {

    constructor(a9, a10, a11) {
FuzzerInjectionPoint(8);
        super();
FuzzerInjectionPoint(9);
        v5.fill(9007199254740991n);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C7(C7, v5, v2);