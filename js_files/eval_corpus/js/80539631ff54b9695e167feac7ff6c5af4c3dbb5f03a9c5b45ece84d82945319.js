
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C2 extends f1 {

    2950627628;

}
FuzzerInjectionPoint(8);
const v3 = new C2();
FuzzerInjectionPoint(9);
v3.includes(C2);