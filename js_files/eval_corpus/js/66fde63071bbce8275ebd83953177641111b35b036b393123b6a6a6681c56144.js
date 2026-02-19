
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = `
FuzzerInjectionPoint(3);
        let v5;
FuzzerInjectionPoint(4);
        try { v5 = ("number").matchAll(); } catch (e) {}
FuzzerInjectionPoint(5);
        v5 / a2;
FuzzerInjectionPoint(6);
        try { ("number").replaceAll(v5, "number"); } catch (e) {}
FuzzerInjectionPoint(7);
        const v9 = {};
FuzzerInjectionPoint(8);
        ArrayBuffer();
FuzzerInjectionPoint(9);
        BigUint64Array();
FuzzerInjectionPoint(10);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(11);
    `;
FuzzerInjectionPoint(12);
    const v17 = {

        [v4]: "number",

        get f() {
FuzzerInjectionPoint(15);
            try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    const v18 = { ...v17 };
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
new Promise(f1);