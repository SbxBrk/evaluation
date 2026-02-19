
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
Object.defineProperty(C1, "toString", { value: Array });
FuzzerInjectionPoint(4);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    delete this[a5];
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v8 = new F2(F2, Array, F2);
FuzzerInjectionPoint(9);
const v9 = v8.constructor;
FuzzerInjectionPoint(10);
try { new v9(C1, C1); } catch (e) {}