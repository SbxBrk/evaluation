
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
this.inf = C1;
FuzzerInjectionPoint(7);
function f4(a5) {
FuzzerInjectionPoint(8);
    let v6 = new WebAssembly.Global({ value: "f32", mutable: true }, inf);
FuzzerInjectionPoint(9);
    v6[Symbol.toPrimitive] = Symbol;
FuzzerInjectionPoint(10);
    v6.value = v6;
FuzzerInjectionPoint(11);
    return Symbol;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
this[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(14);
this.console.timeLog(this);