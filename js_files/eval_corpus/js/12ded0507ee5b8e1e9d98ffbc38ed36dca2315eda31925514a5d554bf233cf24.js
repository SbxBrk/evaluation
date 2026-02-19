
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4, a5) {
FuzzerInjectionPoint(3);
        const v6 = this.constructor;
FuzzerInjectionPoint(4);
        try { new v6(); } catch (e) {}
FuzzerInjectionPoint(5);
    }

    #c = -7462;

}
FuzzerInjectionPoint(8);
new C1();
FuzzerInjectionPoint(9);
("function").normalize("NFKC");