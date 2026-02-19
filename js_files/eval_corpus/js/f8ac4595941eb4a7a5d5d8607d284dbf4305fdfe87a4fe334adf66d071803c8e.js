
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v3 = `
FuzzerInjectionPoint(3);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
    `;
FuzzerInjectionPoint(5);
    return v3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Uint8ClampedArray[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(8);
function F7() {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C9 extends F7 {

    [Uint8ClampedArray] = 100;

}
FuzzerInjectionPoint(14);
const v10 = new C9();
FuzzerInjectionPoint(15);
JSON.toJSON = v10;
FuzzerInjectionPoint(16);
JSON.parse(JSON.stringify(JSON));