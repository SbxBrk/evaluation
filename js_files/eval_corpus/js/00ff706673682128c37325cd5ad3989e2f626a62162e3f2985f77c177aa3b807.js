
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = new Proxy(Int32Array, { ownKeys: f1 });
FuzzerInjectionPoint(6);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
    const v10 = { ...a7 };
FuzzerInjectionPoint(8);
    return Proxy;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { f6(v5); } catch (e) {}
FuzzerInjectionPoint(11);