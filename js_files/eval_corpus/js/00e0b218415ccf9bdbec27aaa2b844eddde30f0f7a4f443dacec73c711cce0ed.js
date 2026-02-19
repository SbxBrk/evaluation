
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v3 = `
FuzzerInjectionPoint(3);
    `;
FuzzerInjectionPoint(4);
    return v3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Uint8ClampedArray[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(7);
function F6() {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C8 extends F6 {

    [Uint8ClampedArray] = 100;

}
FuzzerInjectionPoint(13);
const v9 = new C8();
FuzzerInjectionPoint(14);
JSON.toJSON = v9;
FuzzerInjectionPoint(15);
JSON.parse(JSON.stringify(JSON));