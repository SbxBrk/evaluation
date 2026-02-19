
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 10;
FuzzerInjectionPoint(2);
const v3 = new Int8Array(256);
FuzzerInjectionPoint(3);
class C4 {

    constructor(a6) {
FuzzerInjectionPoint(5);
        let v5 = this;
FuzzerInjectionPoint(6);
        [a6,v0,v5] = v3;
FuzzerInjectionPoint(7);
        const v11 = new SharedArrayBuffer(1000, { maxByteLength: 1000 });
FuzzerInjectionPoint(8);
        const v13 = new Uint8Array(v11);
FuzzerInjectionPoint(9);
        v13.indexOf(a6);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C4(Int8Array);