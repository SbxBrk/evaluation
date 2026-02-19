
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v2 = `
FuzzerInjectionPoint(4);
            /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
        `;
FuzzerInjectionPoint(6);
        try { JSON.parse(v2); } catch (e) {}
FuzzerInjectionPoint(7);
        return v2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f1();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);