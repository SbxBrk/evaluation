
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    return { 3735770665: -663532.7850352083, [1]: 8 };
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C6 extends F0 {

}
FuzzerInjectionPoint(7);
const v7 = new C6();
FuzzerInjectionPoint(8);
JSON.toJSON = v7;
FuzzerInjectionPoint(9);
JSON.parse(JSON.stringify(JSON));