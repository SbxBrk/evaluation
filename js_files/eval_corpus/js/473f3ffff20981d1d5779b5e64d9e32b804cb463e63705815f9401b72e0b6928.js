
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(4);
    arguments.e = arguments;
FuzzerInjectionPoint(5);
    function f6() {
FuzzerInjectionPoint(6);
        return f6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f7(a8) {
FuzzerInjectionPoint(9);
        a8[2];
FuzzerInjectionPoint(10);
        return a8;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    Object.defineProperty(arguments, 1, { configurable: true, enumerable: true, get: f6, set: f7 });
FuzzerInjectionPoint(13);
    arguments[1] = arguments;
FuzzerInjectionPoint(14);
    return C0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1(C0, C0, C0);