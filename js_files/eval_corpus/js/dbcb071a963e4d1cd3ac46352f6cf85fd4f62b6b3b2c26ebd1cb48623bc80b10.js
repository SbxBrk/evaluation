
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Date {

}
FuzzerInjectionPoint(3);
const v2 = new C1(Date);
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    return f3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(v2, "valueOf", { configurable: true, enumerable: true, get: f3 });
FuzzerInjectionPoint(8);
try { v2.toJSON(); } catch (e) {}