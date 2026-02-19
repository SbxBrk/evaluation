
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
let v2;
FuzzerInjectionPoint(6);
try { v2 = new C1(); } catch (e) {}
FuzzerInjectionPoint(7);
function f3() {
FuzzerInjectionPoint(8);
    const v4 = [536870912,4];
FuzzerInjectionPoint(9);
    const v5 = v4[1];
FuzzerInjectionPoint(10);
    function F6() {
FuzzerInjectionPoint(11);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    F6.constructor;
FuzzerInjectionPoint(14);
    const v9 = /a(?!bbb|bb)c*/udi;
FuzzerInjectionPoint(15);
    function f10() {
FuzzerInjectionPoint(16);
        return C1;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(19);
        const v12 = v4[v11];
FuzzerInjectionPoint(20);
        const v13 = v12 != v12;
FuzzerInjectionPoint(21);
        class C15 {

        }
FuzzerInjectionPoint(23);
        const v16 = -820951.1312244651 instanceof C15;
FuzzerInjectionPoint(24);
        [v5,v16,v16,v2];
FuzzerInjectionPoint(25);
        [v12,v16];
FuzzerInjectionPoint(26);
        v13 || v13;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    function f20(a21) {
FuzzerInjectionPoint(29);
        return a21;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    Object.defineProperty(v9, "g", { configurable: true, get: f10, set: f20 });
FuzzerInjectionPoint(32);
    return C0;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f3();
FuzzerInjectionPoint(35);
f3();
FuzzerInjectionPoint(36);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(37);
f3();