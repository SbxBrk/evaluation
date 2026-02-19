
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
function F3(a5) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    this.a = v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C6 extends F3 {

}
FuzzerInjectionPoint(11);
const v7 = new C6();
FuzzerInjectionPoint(12);
const v8 = `
FuzzerInjectionPoint(13);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
`;
FuzzerInjectionPoint(15);
function F11() {
FuzzerInjectionPoint(16);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function f13() {
FuzzerInjectionPoint(19);
    return v8;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
F11[Symbol.toPrimitive] = f13;
FuzzerInjectionPoint(22);
JSON.parse(JSON.stringify([v7,{ [F11]: "Znc" }]));