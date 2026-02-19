
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = `
FuzzerInjectionPoint(3);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
    `;
FuzzerInjectionPoint(5);
    return v1[12];
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v4 = f0();
FuzzerInjectionPoint(8);
class C6 {

    constructor(a8, a9, a10) {
FuzzerInjectionPoint(10);
        eval(a10);
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
const v13 = new C6();
FuzzerInjectionPoint(14);
const v14 = v13.constructor;
FuzzerInjectionPoint(15);
try { new v14("Ucgjk", v4, v4); } catch (e) {}