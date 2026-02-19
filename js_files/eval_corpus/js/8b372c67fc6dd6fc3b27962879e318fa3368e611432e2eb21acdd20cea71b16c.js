
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 extends F1 {

}
FuzzerInjectionPoint(6);
const v4 = new C3();
FuzzerInjectionPoint(7);
v4.toJSON = -810486348;
FuzzerInjectionPoint(8);
JSON.toJSON = v4;
FuzzerInjectionPoint(9);
JSON.parse(JSON.stringify(JSON));