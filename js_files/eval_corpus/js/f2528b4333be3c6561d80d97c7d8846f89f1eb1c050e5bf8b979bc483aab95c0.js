
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v3 = `
FuzzerInjectionPoint(3);
        switch (v3) {
FuzzerInjectionPoint(4);
            case 983958468:
FuzzerInjectionPoint(5);
                break;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
    `;
FuzzerInjectionPoint(9);
    return v3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Date.valueOf = f2;
FuzzerInjectionPoint(12);
class C5 extends Date {

}
FuzzerInjectionPoint(14);
new C5(Date);