
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
WeakSet.toString = f2;
FuzzerInjectionPoint(5);
class C12 {

    static #toString(a14, a15) {
FuzzerInjectionPoint(7);
    }

    static [WeakSet];

    static [WeakSet];

}
FuzzerInjectionPoint(11);
let v16 = new WebAssembly.Global({ value: "f32", mutable: false }, 2.0);
FuzzerInjectionPoint(12);
v16[Symbol.toPrimitive] = Symbol;