
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(33, { maxByteLength: 3138881235 });
FuzzerInjectionPoint(2);
const v6 = new BigUint64Array(v4);
FuzzerInjectionPoint(3);
class C7 {

}
FuzzerInjectionPoint(5);
class C8 extends C7 {

    constructor(a10, a11, a12) {
FuzzerInjectionPoint(7);
        super();
FuzzerInjectionPoint(8);
        v6.fill(9007199254740991n);
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C8();