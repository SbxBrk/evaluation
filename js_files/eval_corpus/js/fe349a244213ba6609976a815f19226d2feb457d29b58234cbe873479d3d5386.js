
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
const v5 = v4.small(v4, f0, v4);
FuzzerInjectionPoint(9);
function F6() {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    return { e: v5, [v5]: v5 };
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
class C9 extends F6 {

}
FuzzerInjectionPoint(15);
const v10 = new C9();
FuzzerInjectionPoint(16);
JSON.toJSON = v10;
FuzzerInjectionPoint(17);
JSON.parse(JSON.stringify(JSON));