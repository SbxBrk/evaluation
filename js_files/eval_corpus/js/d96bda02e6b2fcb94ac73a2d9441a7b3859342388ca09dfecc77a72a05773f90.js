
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
function F5() {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    return { [v4]: this };
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
class C8 extends F5 {

}
FuzzerInjectionPoint(14);
const v9 = new C8();
FuzzerInjectionPoint(15);
JSON.toJSON = v9;
FuzzerInjectionPoint(16);
JSON.parse(JSON.stringify(JSON));