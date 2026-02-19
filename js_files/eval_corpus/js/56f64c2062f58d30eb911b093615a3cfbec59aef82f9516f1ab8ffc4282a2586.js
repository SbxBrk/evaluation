
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    const v6 = `
FuzzerInjectionPoint(6);
        [f0];
FuzzerInjectionPoint(7);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
    `;
FuzzerInjectionPoint(9);
    JSON.parse(v6, f0);
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
try { f3(); } catch (e) {}
FuzzerInjectionPoint(13);