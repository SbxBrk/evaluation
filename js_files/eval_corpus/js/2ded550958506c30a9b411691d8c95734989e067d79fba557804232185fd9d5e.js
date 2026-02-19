
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /ZAja\nZX\cA/ud;
FuzzerInjectionPoint(2);
function F2(a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    return v0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
F2[Symbol.toPrimitive] = f6;
FuzzerInjectionPoint(9);
Object.defineProperty(Uint8Array, "useGrouping", { value: F2 });
FuzzerInjectionPoint(10);
try { (4).toLocaleString(undefined, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(11);