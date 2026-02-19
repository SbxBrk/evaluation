
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.b = 268435456;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C5 extends F2 {

    [Uint8ClampedArray] = 100;

}
FuzzerInjectionPoint(8);
const v6 = new C5();
FuzzerInjectionPoint(9);
JSON.toJSON = v6;
FuzzerInjectionPoint(10);
JSON.parse(JSON.stringify(JSON));