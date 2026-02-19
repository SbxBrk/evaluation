
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = {};
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v1.get = f2;
FuzzerInjectionPoint(8);
const v6 = new Proxy(C0, v1);
FuzzerInjectionPoint(9);
try { new v6(); } catch (e) {}