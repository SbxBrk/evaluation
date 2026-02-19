
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    a2 ?? a2;
FuzzerInjectionPoint(3);
    a3 ?? a3;
FuzzerInjectionPoint(4);
    a4 ?? a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f9() {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f10() {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = [1.7976931348623157e+308,1.0418263838409167];
FuzzerInjectionPoint(11);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
65537 & 65537;
FuzzerInjectionPoint(14);
try {
FuzzerInjectionPoint(15);
    ("m").padEnd(-2, "m");
FuzzerInjectionPoint(16);
} catch(e21) {
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
Reflect.isExtensible(f12);
FuzzerInjectionPoint(19);
const v26 = new WeakRef(Object);
FuzzerInjectionPoint(20);
v26.constructor = f12;
FuzzerInjectionPoint(21);
const v27 = v26?.constructor;
FuzzerInjectionPoint(22);
try { new v27(v11); } catch (e) {}
FuzzerInjectionPoint(23);
function f30(a31) {
FuzzerInjectionPoint(24);
    function f32(a33, a34) {
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
Object.defineProperty(gc, "b", { configurable: true, enumerable: true, set: f30 });
FuzzerInjectionPoint(28);
gc.b = gc;
FuzzerInjectionPoint(29);
const v35 = gc();
FuzzerInjectionPoint(30);
v35 ?? v35;
FuzzerInjectionPoint(31);