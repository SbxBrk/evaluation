
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends F0 {

    static #valueOf(a4, a5) {
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v6 = new C2();
FuzzerInjectionPoint(9);
const v7 = `
FuzzerInjectionPoint(10);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(11);
`;
FuzzerInjectionPoint(12);
JSON.stringify({ type: v7, [C2]: v6 });