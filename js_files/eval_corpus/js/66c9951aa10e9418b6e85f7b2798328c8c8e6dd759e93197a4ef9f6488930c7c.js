
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 extends Uint8ClampedArray {

    constructor(a5, a6) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        const v10 = new SharedArrayBuffer(10, { maxByteLength: 3287 });
FuzzerInjectionPoint(5);
        const v11 = new BigInt64Array(v10);
FuzzerInjectionPoint(6);
        v11.reverse();
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C3();