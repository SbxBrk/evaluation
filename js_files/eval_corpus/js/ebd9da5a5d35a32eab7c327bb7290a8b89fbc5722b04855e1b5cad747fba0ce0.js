
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
class C2 extends C1 {

    constructor(a4, a5) {
FuzzerInjectionPoint(5);
        super();
FuzzerInjectionPoint(6);
        let v6 = new WebAssembly.Global({ value: "i32", mutable: true }, 11507);
FuzzerInjectionPoint(7);
        v6.value *= Proxy;
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C2(Proxy, Proxy);