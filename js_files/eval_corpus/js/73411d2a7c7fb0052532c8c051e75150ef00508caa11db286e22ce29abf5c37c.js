
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 10;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [0.29320029455058827,169.47044626769048,293.3291998537377,-1.7976931348623157e+308,2.220446049250313e-16,1.7112838441019946e+308,918.5317832226006];
FuzzerInjectionPoint(5);
v2.toString = f1;
FuzzerInjectionPoint(6);
(4294967296).toPrecision(v2);
FuzzerInjectionPoint(7);