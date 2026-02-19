
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    h = 4.0;

    ["object"] = "object";

    a = 4.0;

}
FuzzerInjectionPoint(6);
const v3 = new C2();
FuzzerInjectionPoint(7);
v3.toJSON = "object";
FuzzerInjectionPoint(8);
function F4() {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C6 extends F4 {

}
FuzzerInjectionPoint(13);
const v7 = new C6();
FuzzerInjectionPoint(14);
v7.toJSON = v3;
FuzzerInjectionPoint(15);
JSON.toJSON = v7;
FuzzerInjectionPoint(16);
JSON.parse(JSON.stringify(JSON));