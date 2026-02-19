
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        const v8 = new Uint8Array(11);
FuzzerInjectionPoint(4);
        v8.includes(a5);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C2(-1.0, 0.4672131498180543);