
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    ("getUTCMilliseconds")["startsWith"]("startsWith", "startsWith");
FuzzerInjectionPoint(3);
    return "getUTCMilliseconds";
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1.toString = f1;
FuzzerInjectionPoint(6);
class C4 {

    constructor(a6, a7) {
FuzzerInjectionPoint(8);
        f1();
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
        f1();
FuzzerInjectionPoint(11);
    }

    [f1];

}
FuzzerInjectionPoint(14);
new C4();
FuzzerInjectionPoint(15);
new C4();