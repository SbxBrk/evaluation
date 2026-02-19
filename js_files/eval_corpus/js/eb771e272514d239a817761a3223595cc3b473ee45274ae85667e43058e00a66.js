
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return f2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C3 extends f2 {

    [1073741825] = v0;

}
FuzzerInjectionPoint(8);
const v4 = new C3();
FuzzerInjectionPoint(9);
const v6 = ({}).constructor;
FuzzerInjectionPoint(10);
const v7 = v6.defineProperties(v6, v4);
FuzzerInjectionPoint(11);
v7.entries(v7);