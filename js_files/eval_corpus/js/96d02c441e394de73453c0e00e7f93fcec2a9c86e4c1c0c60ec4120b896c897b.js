
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    return f3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f4() {
FuzzerInjectionPoint(7);
    let v5 = f3();
FuzzerInjectionPoint(8);
    v5 >>= v5;
FuzzerInjectionPoint(9);
    const v6 = new f3(Uint8Array);
FuzzerInjectionPoint(10);
    C2.asyncIterator = v6;
FuzzerInjectionPoint(11);
    return f3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f7(a8) {
FuzzerInjectionPoint(14);
    return f4;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
Object.defineProperty(BigInt64Array, "includes", { configurable: true, enumerable: true, get: f4, set: f7 });
FuzzerInjectionPoint(17);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(18);
    const v13 = { __proto__: BigInt64Array };
FuzzerInjectionPoint(19);
    let v14;
FuzzerInjectionPoint(20);
    try { v14 = v13.includes(); } catch (e) {}
FuzzerInjectionPoint(21);
    return v14;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v16 = f9(C2, Uint8Array, f9());
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(25);
f9(BigInt64Array, C2, v16);