
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = `
FuzzerInjectionPoint(3);
        (-9007199254740992).toExponential();
FuzzerInjectionPoint(4);
        const v6 = new Int8Array();
FuzzerInjectionPoint(5);
        v6.toSorted();
FuzzerInjectionPoint(6);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(7);
    `;
FuzzerInjectionPoint(8);
    return v2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Date.valueOf = f1;
FuzzerInjectionPoint(11);
class C9 extends Date {

}
FuzzerInjectionPoint(13);
new C9(Date);