
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [16,7,65535];
FuzzerInjectionPoint(2);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(4);
        ("minor").substring(this, a6);
FuzzerInjectionPoint(5);
        gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C3(v0, v0);
FuzzerInjectionPoint(9);
const v14 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(10);
Symbol.unscopables;
FuzzerInjectionPoint(11);
v14[Symbol] = Date;