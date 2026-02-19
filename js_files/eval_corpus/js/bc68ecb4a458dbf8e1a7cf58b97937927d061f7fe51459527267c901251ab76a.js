
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Array {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    return f3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(v2, 0, { configurable: true, enumerable: true, get: C1, set: f3 });
FuzzerInjectionPoint(8);
class C6 {

}
FuzzerInjectionPoint(10);
try { C6.apply(undefined, v2); } catch (e) {}