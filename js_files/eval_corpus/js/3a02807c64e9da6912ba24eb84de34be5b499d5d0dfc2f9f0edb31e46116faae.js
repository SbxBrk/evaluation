
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [-4294967296,14,-4294967295,-4294967296,9,9,-65537,0,129];
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    return a4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f5(a6) {
FuzzerInjectionPoint(8);
    return a6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(f2, 0, { configurable: true, get: C0, set: f5 });
FuzzerInjectionPoint(11);
try { v1.toLocaleString(f2); } catch (e) {}