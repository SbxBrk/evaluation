
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 extends f1 {

}
FuzzerInjectionPoint(6);
class C4 extends C3 {

}
FuzzerInjectionPoint(8);
const v5 = new C4();
FuzzerInjectionPoint(9);
const v6 = { [4294967295]: 4294967295 };
FuzzerInjectionPoint(10);
const v7 = {};
FuzzerInjectionPoint(11);
v5.constructor.assign(v7, v6);