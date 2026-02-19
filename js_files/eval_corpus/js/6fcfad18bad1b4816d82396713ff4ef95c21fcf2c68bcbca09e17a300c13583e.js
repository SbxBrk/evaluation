
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = `
FuzzerInjectionPoint(3);
        Date.UTC(v2, f1, v2, v2);
FuzzerInjectionPoint(4);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Date.valueOf = f1;
FuzzerInjectionPoint(9);
class C5 extends Date {

}
FuzzerInjectionPoint(11);
new C5(Date);