
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    new ArrayBuffer(1024, { maxByteLength: 1073741825 });
FuzzerInjectionPoint(5);
    return WeakSet;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(WeakSet, Symbol.toPrimitive, { configurable: true, get: f2, set: f3 });
FuzzerInjectionPoint(8);
function f12(a13) {
FuzzerInjectionPoint(9);
    return Symbol;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v14 = Symbol.toPrimitive;
FuzzerInjectionPoint(12);
WeakSet[v14] = f12;
FuzzerInjectionPoint(13);
const v15 = [v14];
FuzzerInjectionPoint(14);
function f16(a17) {
FuzzerInjectionPoint(15);
    return 414745073n;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v15[Symbol.toPrimitive] = f16;
FuzzerInjectionPoint(18);
try { ("flags").substring(WeakSet, v15); } catch (e) {}
FuzzerInjectionPoint(19);
class C21 {

}
FuzzerInjectionPoint(21);
const v22 = new C21();
FuzzerInjectionPoint(22);
function f23(a24, a25) {
FuzzerInjectionPoint(23);
    return f2;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
v22.constructor = f23;
FuzzerInjectionPoint(26);
const v26 = new C21();
FuzzerInjectionPoint(27);
v26[Symbol.toStringTag] = v26;