
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = `
FuzzerInjectionPoint(3);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
    `;
FuzzerInjectionPoint(5);
    return v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v4 = [-1.6569100294004997];
FuzzerInjectionPoint(8);
v4.toString = f1;
FuzzerInjectionPoint(9);
function f6(a7, a8) {
FuzzerInjectionPoint(10);
    const v9 = new Date();
FuzzerInjectionPoint(11);
    v9.timeZone = v4;
FuzzerInjectionPoint(12);
    v9.toLocaleTimeString(1073741825, v9);
FuzzerInjectionPoint(13);
    return f1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
try { f6(); } catch (e) {}
FuzzerInjectionPoint(16);