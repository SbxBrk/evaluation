
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = new WebAssembly.Global({ value: "i32", mutable: true }, -401581884);
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return -9007199254740991;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.valueOf = f2;
FuzzerInjectionPoint(6);
v1.value = v1;
FuzzerInjectionPoint(7);