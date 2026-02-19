
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        const v6 = a4 ** a4;
FuzzerInjectionPoint(4);
        const v10 = new SharedArrayBuffer(64, { maxByteLength: 256 });
FuzzerInjectionPoint(5);
        const v12 = new Float32Array(v10);
FuzzerInjectionPoint(6);
        v12.includes(v6, 1316900252);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C2();