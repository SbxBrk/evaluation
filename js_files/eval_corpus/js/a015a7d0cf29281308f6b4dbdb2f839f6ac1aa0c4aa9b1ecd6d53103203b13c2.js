
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 9007199254740990;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Proxy.toString = f1;
FuzzerInjectionPoint(5);
class C3 {

}
FuzzerInjectionPoint(7);
class C4 extends C3 {

    constructor(a6, a7) {
FuzzerInjectionPoint(9);
        super();
FuzzerInjectionPoint(10);
        let v8 = new WebAssembly.Global({ value: "i32", mutable: true }, 11507);
FuzzerInjectionPoint(11);
        v8.value *= Proxy;
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
new C4();