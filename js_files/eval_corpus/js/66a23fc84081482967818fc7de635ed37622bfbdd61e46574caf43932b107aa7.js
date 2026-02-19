
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array(13215299);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v12 = {

        m(a5, a6) {
FuzzerInjectionPoint(5);
            gc({ type: "minor" });
FuzzerInjectionPoint(6);
            const v11 = %WasmStruct();
FuzzerInjectionPoint(7);
            return f3;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    const v14 = v12.m().arguments;
FuzzerInjectionPoint(11);
    v14.b = v14;
FuzzerInjectionPoint(12);
    return Int8Array;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3();