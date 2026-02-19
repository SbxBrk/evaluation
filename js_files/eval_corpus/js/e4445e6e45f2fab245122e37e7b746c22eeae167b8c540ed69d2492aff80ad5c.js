
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.iterator;
FuzzerInjectionPoint(2);
const v3 = {

    [v1]() {
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
class C6 {

    h = 4.0;

    ["object"] = "object";

    a = 4.0;

}
FuzzerInjectionPoint(11);
const v7 = new C6();
FuzzerInjectionPoint(12);
v7.toJSON = "object";
FuzzerInjectionPoint(13);
function F8() {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
class C10 extends F8 {

}
FuzzerInjectionPoint(18);
const v11 = new C10();
FuzzerInjectionPoint(19);
v11.toJSON = v7;
FuzzerInjectionPoint(20);
JSON.toJSON = v11;
FuzzerInjectionPoint(21);
JSON.parse(JSON.stringify(JSON));