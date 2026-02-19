
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 in "toTimeString") {
FuzzerInjectionPoint(2);
    function F2(a4, a5, a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        const v8 = `
FuzzerInjectionPoint(5);
            const v10 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
            class C11 extends Set {

                [v10] = C11;

            }
FuzzerInjectionPoint(9);
            C11.a = C11;
FuzzerInjectionPoint(10);
        `;
FuzzerInjectionPoint(11);
        const t10 = eval(v8) ?? Int32Array;
FuzzerInjectionPoint(12);
        new t10();
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    new F2(v1, "toTimeString", F2);
FuzzerInjectionPoint(15);
}