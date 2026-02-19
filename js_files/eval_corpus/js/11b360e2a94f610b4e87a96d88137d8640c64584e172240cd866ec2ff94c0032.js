
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = d8.getExtrasBindingObject();
FuzzerInjectionPoint(2);
v1.trace(v1, v1, v1, d8);
FuzzerInjectionPoint(3);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(5);
        let v7;
FuzzerInjectionPoint(6);
        try { v7 = new a6(); } catch (e) {}
FuzzerInjectionPoint(7);
        const v9 = new Uint8Array(v1, v7);
FuzzerInjectionPoint(8);
        ({}).constructor.seal(v9);
FuzzerInjectionPoint(9);
        const v15 = Int8Array.constructor;
FuzzerInjectionPoint(10);
        try { v15("8eu"); } catch (e) {}
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C3(C3, C3);