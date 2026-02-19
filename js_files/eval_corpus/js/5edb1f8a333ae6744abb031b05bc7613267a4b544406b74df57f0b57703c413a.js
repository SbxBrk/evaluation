
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 in "toTimeString") {
FuzzerInjectionPoint(2);
    const v2 = v1.constructor;
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        const v4 = `
FuzzerInjectionPoint(5);
            /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
        `;
FuzzerInjectionPoint(7);
        return v4;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    v2.toString = f3;
FuzzerInjectionPoint(10);
    const v6 = new v2(v2);
FuzzerInjectionPoint(11);
    JSON.stringify(v6);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);