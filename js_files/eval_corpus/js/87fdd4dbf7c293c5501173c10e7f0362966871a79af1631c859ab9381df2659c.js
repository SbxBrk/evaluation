
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -6;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

}
FuzzerInjectionPoint(6);
C2.valueOf = f1;
FuzzerInjectionPoint(7);
function f3() {
FuzzerInjectionPoint(8);
    let v4 = new WebAssembly.Global({ value: "i64", mutable: false }, -9n);
FuzzerInjectionPoint(9);
    v4.value;
FuzzerInjectionPoint(10);
    const v7 = { 3: undefined };
FuzzerInjectionPoint(11);
    const v10 = !(!(++C2));
FuzzerInjectionPoint(12);
    (-2444n).toLocaleString().substring(v10);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(17);
f3();