
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v3 = {

    toString() {
FuzzerInjectionPoint(5);
        return f0 >> this;
FuzzerInjectionPoint(6);
    },

    [f0]: f0,

};
FuzzerInjectionPoint(9);
try { v3.toString(f0, f0, v3, v3, f0); } catch (e) {}
FuzzerInjectionPoint(10);
function f5(a6) {
FuzzerInjectionPoint(11);
    return v3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
class C7 extends f5 {

}
FuzzerInjectionPoint(15);
C7.arguments;