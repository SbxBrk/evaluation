
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
Object.defineProperty(WeakSet, Symbol.toPrimitive, { configurable: true, value: Symbol });
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    const v7 = { d: WeakSet, [WeakSet]: a6, h: a5, b: C1 };
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = new Uint8Array(255);
FuzzerInjectionPoint(8);
v10.find(f4);
FuzzerInjectionPoint(9);
const t8 = {};
FuzzerInjectionPoint(10);
t8.d = C1;