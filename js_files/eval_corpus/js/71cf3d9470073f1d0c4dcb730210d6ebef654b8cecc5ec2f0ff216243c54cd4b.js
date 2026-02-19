
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    valueOf(a2) {
FuzzerInjectionPoint(3);
        const v3 = %WasmStruct();
FuzzerInjectionPoint(4);
        Object.defineProperty(v3, "d", { writable: true, configurable: true, value: -536784375 });
FuzzerInjectionPoint(5);
        return v3;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
const v5 = { __proto__: v4 };
FuzzerInjectionPoint(9);
try { v5.valueOf(); } catch (e) {}