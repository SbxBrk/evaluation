
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -7.141699930146746e+306;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    eval(eval);
FuzzerInjectionPoint(4);
    v0--;
FuzzerInjectionPoint(5);
    return eval;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);