
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = `
FuzzerInjectionPoint(3);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
    `;
FuzzerInjectionPoint(5);
    const v9 = {

        [v4]: "number",

        get f() {
FuzzerInjectionPoint(8);
            try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return { ...v9 };
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new Promise(f1);