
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
function f3(a4) {
FuzzerInjectionPoint(8);
    let v5 = new WebAssembly.Global({ value: "f32", mutable: true }, inf);
FuzzerInjectionPoint(9);
    return v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
this[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(12);
this.console.timeLog(this);