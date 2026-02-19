
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v2 = `
FuzzerInjectionPoint(4);
            /3?/dvi;
FuzzerInjectionPoint(5);
        `;
FuzzerInjectionPoint(6);
        try { JSON.parse(v2); } catch (e) {}
FuzzerInjectionPoint(7);
        return f1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f1();
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);