
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v3 = new Proxy(C1, Reflect);
FuzzerInjectionPoint(4);
function f5(a6, a7) {
FuzzerInjectionPoint(5);
    return Int32Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = new Proxy(v3, { getOwnPropertyDescriptor: f5 });
FuzzerInjectionPoint(8);
try { v9.bind(); } catch (e) {}