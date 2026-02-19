
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new WeakMap();
FuzzerInjectionPoint(2);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(4);
        gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(5);
        this.toJSON();
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
try { new C3(); } catch (e) {}
FuzzerInjectionPoint(9);
function f14(a15, a16) {
FuzzerInjectionPoint(10);
    let v17 = new WebAssembly.Memory({ initial: 2, maximum: 30893, address: 'i32' });
FuzzerInjectionPoint(11);
    v17.grow(1000.0);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
C3.toString = f14;
FuzzerInjectionPoint(14);
class C19 {

    [C3] = C3;

}