
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    return C1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(C1, "c", { enumerable: true, set: f2 });
FuzzerInjectionPoint(7);
const v5 = new Proxy(C1, Reflect);
FuzzerInjectionPoint(8);
const v6 = { ...v5 };