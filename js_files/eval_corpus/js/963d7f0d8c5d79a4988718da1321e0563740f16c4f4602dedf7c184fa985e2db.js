
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    ("Ud").localeCompare("Ud", "Ud", "Ud");
FuzzerInjectionPoint(3);
    return "Ud";
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = f1("Ud", f1);
FuzzerInjectionPoint(6);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(8);
        this.e();
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
    }

    e = f1;

}
FuzzerInjectionPoint(13);
new C6(C6, v5);
FuzzerInjectionPoint(14);
new C6();