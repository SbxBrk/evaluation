
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4) {
FuzzerInjectionPoint(3);
        for (let i = 0; i < 10; i++) {
FuzzerInjectionPoint(4);
            try { new a4(); } catch (e) {}
FuzzerInjectionPoint(5);
            (typeof 8 === "bigint") || Symbol;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C2(C2);