
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    const v1 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
    function f2(a3, a4) {
FuzzerInjectionPoint(4);
        const v5 = %WasmArray();
FuzzerInjectionPoint(5);
        return v1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v7 = constructor();
FuzzerInjectionPoint(8);
    try { v7.decodeURIComponent(f2); } catch (e) {}
FuzzerInjectionPoint(9);
`;
FuzzerInjectionPoint(10);
eval(v0);
FuzzerInjectionPoint(11);