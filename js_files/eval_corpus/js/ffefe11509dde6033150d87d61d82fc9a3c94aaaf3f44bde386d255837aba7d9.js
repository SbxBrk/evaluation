
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    h;

}
FuzzerInjectionPoint(4);
new C0();
FuzzerInjectionPoint(5);
const v4 = { e: C0 };
FuzzerInjectionPoint(6);
function F5() {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
let v7 = new F5();
FuzzerInjectionPoint(10);
const v9 = [1024];
FuzzerInjectionPoint(11);
function f10(a11, a12) {
FuzzerInjectionPoint(12);
    return 4096;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f13() {
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v15 = ("Mu").blink();
FuzzerInjectionPoint(17);
function f16() {
FuzzerInjectionPoint(18);
    return {};
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
let v18 = f16();
FuzzerInjectionPoint(21);
Object.defineProperty(v18, "toString", { writable: true, configurable: true, enumerable: true, value: f10 });
FuzzerInjectionPoint(22);
try { v18(); } catch (e) {}
FuzzerInjectionPoint(23);
function f21() {
FuzzerInjectionPoint(24);
    for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(25);
        v22 * v22;
FuzzerInjectionPoint(26);
        const v24 = v22 - v22;
FuzzerInjectionPoint(27);
        v24 - v24;
FuzzerInjectionPoint(28);
        const v26 = v15[v22];
FuzzerInjectionPoint(29);
        v18--;
FuzzerInjectionPoint(30);
        const v28 = [v26];
FuzzerInjectionPoint(31);
        v28.push(v9);
FuzzerInjectionPoint(32);
        v7++;
FuzzerInjectionPoint(33);
        v28[0];
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    try { new Symbol(); } catch (e) {}
FuzzerInjectionPoint(36);
    const v35 = new Uint8ClampedArray();
FuzzerInjectionPoint(37);
    v35[2];
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f21();
FuzzerInjectionPoint(40);
f21();
FuzzerInjectionPoint(41);
%OptimizeMaglevOnNextCall(f21);
FuzzerInjectionPoint(42);
f21();