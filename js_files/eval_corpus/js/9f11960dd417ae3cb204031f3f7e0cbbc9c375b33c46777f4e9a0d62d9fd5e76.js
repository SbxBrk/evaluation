
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        const v5 = a3 ** a3;
FuzzerInjectionPoint(4);
        const v9 = new SharedArrayBuffer(64, { maxByteLength: 256 });
FuzzerInjectionPoint(5);
        const v11 = new Float32Array(v9);
FuzzerInjectionPoint(6);
        v11.includes(v5);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C1(256);