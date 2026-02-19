
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    Object.defineProperty(this, "d", { configurable: true, enumerable: true, value: F0 });
FuzzerInjectionPoint(4);
    this.d = this;
FuzzerInjectionPoint(5);
    this.h = -4294967297;
FuzzerInjectionPoint(6);
    this.b = -4294967297;
FuzzerInjectionPoint(7);
    this.d = -4294967297;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v3 = new F0();
FuzzerInjectionPoint(10);
const v4 = new F0();
FuzzerInjectionPoint(11);
const v5 = [-3.0,0.3502022582451323,-4.0,992175.4466351527,0.7687161343105167,-7.372569994031326];
FuzzerInjectionPoint(12);
function f6() {
FuzzerInjectionPoint(13);
    v5 & v5;
FuzzerInjectionPoint(14);
    Symbol.hasInstance = Symbol;
FuzzerInjectionPoint(15);
    const v9 = Symbol.toPrimitive;
FuzzerInjectionPoint(16);
    const v10 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(17);
    const v11 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(18);
    const v22 = {

        m(a13, a14, a15) {
FuzzerInjectionPoint(20);
            a14.dotAll;
FuzzerInjectionPoint(21);
            a15 ?? a15;
FuzzerInjectionPoint(22);
            function f18() {
FuzzerInjectionPoint(23);
                return f6;
FuzzerInjectionPoint(24);
            }
FuzzerInjectionPoint(25);
            function f19(a20) {
FuzzerInjectionPoint(26);
            }
FuzzerInjectionPoint(27);
            Object.defineProperty(v9, "g", { enumerable: true, get: f18, set: f19 });
FuzzerInjectionPoint(28);
            v11();
FuzzerInjectionPoint(29);
        },

    };
FuzzerInjectionPoint(31);
    const v23 = v22?.__defineGetter__;
FuzzerInjectionPoint(32);
    try { new v23(v3, v4); } catch (e) {}
FuzzerInjectionPoint(33);
    try { v22.m(v10, v11); } catch (e) {}
FuzzerInjectionPoint(34);
    return f6;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f6();
FuzzerInjectionPoint(37);
f6();
FuzzerInjectionPoint(38);
f6.caller = f6;
FuzzerInjectionPoint(39);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(40);
f6();