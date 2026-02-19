
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = { __proto__: f0, b: undefined };
FuzzerInjectionPoint(5);
function F3() {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    this.b = 1073741824;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C6 extends F3 {

}
FuzzerInjectionPoint(11);
const v7 = new C6();
FuzzerInjectionPoint(12);
JSON.g = v7;
FuzzerInjectionPoint(13);
JSON.parse(JSON.stringify(JSON));