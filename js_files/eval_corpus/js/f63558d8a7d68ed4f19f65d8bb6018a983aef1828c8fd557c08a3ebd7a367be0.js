
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    #p(a3) {
FuzzerInjectionPoint(3);
        super["E"] = a3;
FuzzerInjectionPoint(4);
    }

    static {
FuzzerInjectionPoint(6);
        const v5 = %WasmStruct();
FuzzerInjectionPoint(7);
        try {
FuzzerInjectionPoint(8);
            v5.#p();
FuzzerInjectionPoint(9);
        } catch(e7) {
FuzzerInjectionPoint(10);
            e7.stack;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    }

}