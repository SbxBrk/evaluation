
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    function f2(a3) {
FuzzerInjectionPoint(5);
        return ("").fontsize(f2);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(C0, "valueOf", { configurable: true, enumerable: true, get: f1 });
FuzzerInjectionPoint(10);
C0.valueOf();