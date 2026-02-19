
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
Object.defineProperty(C2, Symbol.isConcatSpreadable, { configurable: true, value: "e" });
FuzzerInjectionPoint(4);
const v5 = new C2();
FuzzerInjectionPoint(5);
v5[Symbol.isConcatSpreadable] = Float32Array;
FuzzerInjectionPoint(6);
([C2]).concat(C2).concat(v5);