
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        class C7 {

            constructor(a9, a10) {
FuzzerInjectionPoint(5);
                const v11 = %WasmStruct();
FuzzerInjectionPoint(6);
            }

        }
FuzzerInjectionPoint(8);
        const v12 = C7.toString();
FuzzerInjectionPoint(9);
        v12.replace(v12, a3);
FuzzerInjectionPoint(10);
        return this.console.trace(a1, f2);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f2(a1);
FuzzerInjectionPoint(13);
    return f2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0(f0);