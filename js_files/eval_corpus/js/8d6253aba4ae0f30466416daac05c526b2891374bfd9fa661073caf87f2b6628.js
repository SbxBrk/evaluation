
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [Uint8ClampedArray,BigUint64Array];
FuzzerInjectionPoint(2);
function F3() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C5 extends F3 {

    c = v2;

}
FuzzerInjectionPoint(8);
const v6 = new C5();
FuzzerInjectionPoint(9);
JSON.toJSON = v6;
FuzzerInjectionPoint(10);
JSON.parse(JSON.stringify(JSON));