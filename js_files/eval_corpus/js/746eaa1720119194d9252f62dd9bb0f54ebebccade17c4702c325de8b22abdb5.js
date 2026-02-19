
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v3 = "-2147483647";
FuzzerInjectionPoint(5);
class C4 extends f0 {

    constructor(a6, a7) {
FuzzerInjectionPoint(7);
        super();
FuzzerInjectionPoint(8);
        v3 >>>= "0X0i";
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C4("0X0i", f0);