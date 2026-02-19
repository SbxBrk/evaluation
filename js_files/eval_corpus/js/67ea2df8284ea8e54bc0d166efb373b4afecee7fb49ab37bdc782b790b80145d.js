
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(512);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v4 = `
FuzzerInjectionPoint(4);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    return v4[12];
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f3();
FuzzerInjectionPoint(9);
const v8 = v7.small(v2, v7);
FuzzerInjectionPoint(10);
function F9() {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    return { h: v2, e: v8 };
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C12 extends F9 {

}
FuzzerInjectionPoint(16);
const v13 = new C12();
FuzzerInjectionPoint(17);
JSON.toJSON = v13;
FuzzerInjectionPoint(18);
JSON.stringify(JSON);