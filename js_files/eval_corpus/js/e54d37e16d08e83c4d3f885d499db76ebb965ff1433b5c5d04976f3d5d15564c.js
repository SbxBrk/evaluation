
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return "yL3H";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends f1 {

    constructor(a4, a5, a6, a7) {
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        ("yL3H").hasOwnProperty(a5, "yL3H", a4, this);
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C2("yL3H", f1, C2, C2);