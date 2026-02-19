
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v2 = 2455 >>> 2455;
FuzzerInjectionPoint(3);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(5);
        const v11 = new SharedArrayBuffer(3, { maxByteLength: 3366820015 });
FuzzerInjectionPoint(6);
        const v13 = new Int8Array(v11);
FuzzerInjectionPoint(7);
        v13.includes(a6);
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v15 = new C3(v2, 2455);
FuzzerInjectionPoint(11);
const v16 = v15.constructor;
FuzzerInjectionPoint(12);
const v17 = new v16(C3, v16, v2, C3);
FuzzerInjectionPoint(13);
const t12 = v17.constructor;
FuzzerInjectionPoint(14);
new t12(v0, v2);