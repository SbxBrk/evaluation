
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v2 = [536870912,4];
FuzzerInjectionPoint(5);
    Object.defineProperty(v2, 7, { configurable: true, enumerable: true, value: v2 });
FuzzerInjectionPoint(6);
    function f5() {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    try { f5.apply(C0, v2); } catch (e) {}
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();