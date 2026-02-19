
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return C0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C3 extends f1 {

    constructor(a5, a6) {
FuzzerInjectionPoint(8);
        super();
FuzzerInjectionPoint(9);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(10);
            arguments[1] = this;
FuzzerInjectionPoint(11);
            delete arguments[v7];
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C3(-1000000000.0, -1000000000.0, C0);