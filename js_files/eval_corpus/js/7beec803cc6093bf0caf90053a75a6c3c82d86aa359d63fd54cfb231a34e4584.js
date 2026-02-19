
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(Int32Array, 0, { enumerable: true, get: f1, set: f2 });
FuzzerInjectionPoint(8);
function f5() {
FuzzerInjectionPoint(9);
    return f2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f6(a7) {
FuzzerInjectionPoint(12);
    const v10 = new Proxy(Int32Array, Reflect);
FuzzerInjectionPoint(13);
    const v11 = { ...v10 };
FuzzerInjectionPoint(14);
    return Reflect;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
Object.defineProperty(Symbol, Symbol.toPrimitive, { get: f5, set: f6 });
FuzzerInjectionPoint(17);
function f13() {
FuzzerInjectionPoint(18);
    return Symbol;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
Symbol[Symbol.toPrimitive] = f13;
FuzzerInjectionPoint(21);