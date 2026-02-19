
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(4);
        const v10 = new SharedArrayBuffer(3, { maxByteLength: 3366820015 });
FuzzerInjectionPoint(5);
        const v12 = new Int8Array(v10);
FuzzerInjectionPoint(6);
        v12.includes(a5);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v14 = new C2(C2, C2);
FuzzerInjectionPoint(10);
const t9 = v14.constructor;
FuzzerInjectionPoint(11);
const v16 = new t9();
FuzzerInjectionPoint(12);
const t11 = v16.constructor;
FuzzerInjectionPoint(13);
new t11(undefined, v0);