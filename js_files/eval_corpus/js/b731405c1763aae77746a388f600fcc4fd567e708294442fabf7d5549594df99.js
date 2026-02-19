
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4) {
FuzzerInjectionPoint(3);
        const v9 = new SharedArrayBuffer(1000, { maxByteLength: 1000 });
FuzzerInjectionPoint(4);
        const v11 = new Uint8Array(v9);
FuzzerInjectionPoint(5);
        v11.indexOf(a4);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C2(-9007199254740990);
FuzzerInjectionPoint(9);
new C2(0.7679165658981583);