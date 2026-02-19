
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Float32Array {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        const v7 = (4294967296).toString();
FuzzerInjectionPoint(5);
        const v10 = new ArrayBuffer(1909, { maxByteLength: v7 });
FuzzerInjectionPoint(6);
        const v12 = new BigInt64Array(v10);
FuzzerInjectionPoint(7);
        v12.fill(v7);
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C1();