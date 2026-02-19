
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741824,462233257,65536,-8,55656,-1855807173,-11585,127,-4096];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = `
FuzzerInjectionPoint(4);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    return v2[12];
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
JSON.stringify(f1(), v0);
FuzzerInjectionPoint(9);