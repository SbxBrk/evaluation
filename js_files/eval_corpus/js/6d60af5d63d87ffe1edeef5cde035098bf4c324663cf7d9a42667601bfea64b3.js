
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    [9007199254740990n] = 2131360951n;

}
FuzzerInjectionPoint(4);
const v3 = new C2();
FuzzerInjectionPoint(5);
function F4(a6, a7) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    function f8() {
FuzzerInjectionPoint(8);
        return C2;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    function f9(a10) {
FuzzerInjectionPoint(11);
        delete v3[a7];
FuzzerInjectionPoint(12);
        return C2;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    Object.defineProperty(this, "c", { get: f8, set: f9 });
FuzzerInjectionPoint(15);
    this.c = 9007199254740990n;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new F4(2131360951n, 9007199254740990n);