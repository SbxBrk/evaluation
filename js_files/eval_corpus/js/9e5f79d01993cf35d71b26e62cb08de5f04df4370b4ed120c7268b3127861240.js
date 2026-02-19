
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f2() {
FuzzerInjectionPoint(7);
    function f3(a4) {
FuzzerInjectionPoint(8);
        return f3;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    Object.defineProperty(C0, 4294967295, { configurable: true, get: f1, set: f3 });
FuzzerInjectionPoint(11);
    return f2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
f2();