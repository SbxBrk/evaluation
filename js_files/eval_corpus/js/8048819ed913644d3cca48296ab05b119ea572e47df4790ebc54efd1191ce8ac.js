
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /P\u0060*/usgiy;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
        arguments[1] = 28426;
FuzzerInjectionPoint(5);
        arguments[1] = arguments;
FuzzerInjectionPoint(6);
        return f3;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f3();
FuzzerInjectionPoint(9);
    return f3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
v1.toString = f2;
FuzzerInjectionPoint(12);
v1.toString();
FuzzerInjectionPoint(13);