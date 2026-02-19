
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    h = 4.0;

    ["object"] = "object";

}
FuzzerInjectionPoint(5);
const v3 = new C2();
FuzzerInjectionPoint(6);
function F4() {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C6 extends F4 {

}
FuzzerInjectionPoint(11);
const v7 = new C6();
FuzzerInjectionPoint(12);
v7.toJSON = v3;
FuzzerInjectionPoint(13);
JSON.toJSON = v7;
FuzzerInjectionPoint(14);
JSON.parse(JSON.stringify(JSON));