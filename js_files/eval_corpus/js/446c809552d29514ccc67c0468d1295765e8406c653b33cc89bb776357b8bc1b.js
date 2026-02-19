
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
const v8 = {

    [-4294967295]: -4294967295,

    valueOf(a7) {
FuzzerInjectionPoint(12);
        return a7;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
const v9 = {};
FuzzerInjectionPoint(16);
v5.constructor.assign(v9, v8);