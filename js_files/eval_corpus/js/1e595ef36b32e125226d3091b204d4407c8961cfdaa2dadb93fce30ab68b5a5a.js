
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends f0 {

}
FuzzerInjectionPoint(6);
class C4 {

    static {
FuzzerInjectionPoint(8);
        this[-2] = -1073741824n;
FuzzerInjectionPoint(9);
        C2.__proto__ = this;
FuzzerInjectionPoint(10);
        delete this[-2];
FuzzerInjectionPoint(11);
    }

}