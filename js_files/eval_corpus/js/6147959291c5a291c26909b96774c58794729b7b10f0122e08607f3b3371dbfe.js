
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = [1];
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    return f3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C4 extends f3 {

    [1073741825] = v1;

}
FuzzerInjectionPoint(9);
const v5 = new C4();
FuzzerInjectionPoint(10);
({}).constructor.defineProperties(v0, v5);