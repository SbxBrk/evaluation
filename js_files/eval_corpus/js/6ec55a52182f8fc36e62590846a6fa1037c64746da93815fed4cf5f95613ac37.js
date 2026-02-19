
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [10,-9007199254740991,-16,4,-1073741824,42213];
FuzzerInjectionPoint(2);
const v1 = [29735];
FuzzerInjectionPoint(3);
const v2 = [-4605070,-667801690,1053460662,-164668676];
FuzzerInjectionPoint(4);
function F3(a5, a6) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    const v7 = this.propertyIsEnumerable;
FuzzerInjectionPoint(7);
    try { new v7(a5); } catch (e) {}
FuzzerInjectionPoint(8);
    this.a = v1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = new F3(v2, v0);
FuzzerInjectionPoint(11);
const v10 = v9.constructor;
FuzzerInjectionPoint(12);
try { new v10(v0, v9); } catch (e) {}
FuzzerInjectionPoint(13);
new F3(v1, v2);
FuzzerInjectionPoint(14);
const v18 = new Float32Array(3);
FuzzerInjectionPoint(15);
v18[2];
FuzzerInjectionPoint(16);
class C20 {

}
FuzzerInjectionPoint(18);
const v21 = new C20();
FuzzerInjectionPoint(19);
const v22 = new C20();
FuzzerInjectionPoint(20);
function f23(a24, a25) {
FuzzerInjectionPoint(21);
    a24.propertyIsEnumerable(v22);
FuzzerInjectionPoint(22);
    let v27;
FuzzerInjectionPoint(23);
    try { v27 = a25.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(24);
    v27.isWellFormed();
FuzzerInjectionPoint(25);
    const v29 = a25[16];
FuzzerInjectionPoint(26);
    v29 ?? v29;
FuzzerInjectionPoint(27);
    a25[16] = a25;
FuzzerInjectionPoint(28);
    const v31 = {};
FuzzerInjectionPoint(29);
    v31.h = v31;
FuzzerInjectionPoint(30);
    return v31;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v32 = f23(v21, v22);
FuzzerInjectionPoint(33);
class C33 {

    constructor(a35, a36) {
FuzzerInjectionPoint(35);
        const v37 = this.e;
FuzzerInjectionPoint(36);
        try { new v37(a36, f23); } catch (e) {}
FuzzerInjectionPoint(37);
        a36 ?? a36;
FuzzerInjectionPoint(38);
        const v40 = this.e(a35, this);
FuzzerInjectionPoint(39);
        v40.h = v40;
FuzzerInjectionPoint(40);
        f23(this, v32);
FuzzerInjectionPoint(41);
        %OptimizeFunctionOnNextCall(f23);
FuzzerInjectionPoint(42);
    }

    e = f23;

}
FuzzerInjectionPoint(45);
try { new C33(C20, C20); } catch (e) {}
FuzzerInjectionPoint(46);
const v43 = new C33(f23);
FuzzerInjectionPoint(47);
v43[16];
FuzzerInjectionPoint(48);
new C33(v32);