
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
v0.h = v0;
FuzzerInjectionPoint(3);
class C3 {

    h = 4.0;

    ["object"] = "object";

    a = 4.0;

}
FuzzerInjectionPoint(8);
const v4 = new C3();
FuzzerInjectionPoint(9);
v4.toJSON = "object";
FuzzerInjectionPoint(10);
function F5() {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
class C7 extends F5 {

}
FuzzerInjectionPoint(15);
const v8 = new C7();
FuzzerInjectionPoint(16);
v8.toJSON = v4;
FuzzerInjectionPoint(17);
JSON.toJSON = v8;
FuzzerInjectionPoint(18);
JSON.parse(JSON.stringify(JSON));