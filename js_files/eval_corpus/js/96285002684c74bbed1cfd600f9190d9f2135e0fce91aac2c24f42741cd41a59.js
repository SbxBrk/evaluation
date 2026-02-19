
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
        class C8 {

            constructor(a10, a11) {
FuzzerInjectionPoint(5);
                const v12 = %WasmStruct();
FuzzerInjectionPoint(6);
            }

            static [a2] = undefined;

        }
FuzzerInjectionPoint(9);
        const v13 = C8.toString(C8, a2, f3, f1);
FuzzerInjectionPoint(10);
        v13.replace(v13, a4);
FuzzerInjectionPoint(11);
        this.console.trace(a2, f3);
FuzzerInjectionPoint(12);
        return a2;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f3(a2);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1(f1);