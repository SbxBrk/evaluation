
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        const v10 = new SharedArrayBuffer(3, { maxByteLength: 3366820015 });
FuzzerInjectionPoint(4);
        const v11 = new Int8Array(v10);
FuzzerInjectionPoint(5);
        v11.includes(a5);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C2(Int8Array, 127);