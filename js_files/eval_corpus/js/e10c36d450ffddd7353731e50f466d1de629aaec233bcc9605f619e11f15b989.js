
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f3() {
FuzzerInjectionPoint(7);
    let v4 = f1();
FuzzerInjectionPoint(8);
    v4 >>= v4;
FuzzerInjectionPoint(9);
    const v5 = new f1();
FuzzerInjectionPoint(10);
    C0.valueOf = v5;
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f6(a7) {
FuzzerInjectionPoint(14);
    return f1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
Object.defineProperty(BigInt64Array, "includes", { configurable: true, enumerable: true, get: f3, set: f6 });
FuzzerInjectionPoint(17);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(18);
    const v12 = { __proto__: BigInt64Array };
FuzzerInjectionPoint(19);
    let v13;
FuzzerInjectionPoint(20);
    try { v13 = v12.includes(); } catch (e) {}
FuzzerInjectionPoint(21);
    return v13;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v14 = f8(f6, C0, f8);
FuzzerInjectionPoint(24);
f8(v14, C0, v14);
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(26);
f8(C0, v14, f6);