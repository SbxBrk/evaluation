
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        const v5 = a3 ** a3;
FuzzerInjectionPoint(4);
        const v10 = new SharedArrayBuffer(64, { maxByteLength: 64 });
FuzzerInjectionPoint(5);
        const v12 = new Float32Array(v10);
FuzzerInjectionPoint(6);
        v12.indexOf(v5);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C1(121.0970941974067);