
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3) {
FuzzerInjectionPoint(3);
        const v6 = new SharedArrayBuffer(1000);
FuzzerInjectionPoint(4);
        const v8 = new Uint8Array(v6);
FuzzerInjectionPoint(5);
        v8.indexOf(a3);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C1(255);