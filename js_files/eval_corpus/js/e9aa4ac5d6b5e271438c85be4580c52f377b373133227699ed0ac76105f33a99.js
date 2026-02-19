
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    n(a2) {
FuzzerInjectionPoint(3);
        const v3 = %WasmStruct();
FuzzerInjectionPoint(4);
        super[v3] = "caller";
FuzzerInjectionPoint(5);
        return this;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
try { v4.n(); } catch (e) {}