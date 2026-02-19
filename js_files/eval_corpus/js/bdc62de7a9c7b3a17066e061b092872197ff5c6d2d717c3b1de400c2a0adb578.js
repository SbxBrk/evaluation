
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [0.29320029455058827,169.47044626769048,293.3291998537377,-1.7976931348623157e+308,2.220446049250313e-16,1.7112838441019946e+308,918.5317832226006];
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    return 64;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(6);
(4294967296).toPrecision(v2);
FuzzerInjectionPoint(7);