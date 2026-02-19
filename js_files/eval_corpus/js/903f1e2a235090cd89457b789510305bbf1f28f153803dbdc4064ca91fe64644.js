
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 3138881235 };
FuzzerInjectionPoint(2);
const v4 = new ArrayBuffer(33, v2);
FuzzerInjectionPoint(3);
const v6 = new BigUint64Array(v4);
FuzzerInjectionPoint(4);
class C7 {

}
FuzzerInjectionPoint(6);
class C8 extends C7 {

    constructor(a10, a11, a12) {
FuzzerInjectionPoint(8);
        super();
FuzzerInjectionPoint(9);
        v6.indexOf(9007199254740991n);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C8(C8, v2, 3138881235);