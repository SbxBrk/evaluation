
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    a2.g = a2;
FuzzerInjectionPoint(5);
    a3[16] = a3;
FuzzerInjectionPoint(6);
    a3[16] = a3;
FuzzerInjectionPoint(7);
    const v4 = a2.isPrototypeOf(a2);
FuzzerInjectionPoint(8);
    try { ("63515").trim(); } catch (e) {}
FuzzerInjectionPoint(9);
    const v7 = /MjL/mdvi;
FuzzerInjectionPoint(10);
    try { v7.compile(a2); } catch (e) {}
FuzzerInjectionPoint(11);
    class C9 {

        #n(a11, a12) {
FuzzerInjectionPoint(13);
        }

    }
FuzzerInjectionPoint(15);
    try { C9(); } catch (e) {}
FuzzerInjectionPoint(16);
    function f14() {
FuzzerInjectionPoint(17);
        return "63515";
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v16 = new Map();
FuzzerInjectionPoint(20);
    v16.values();
FuzzerInjectionPoint(21);
    const v18 = [];
FuzzerInjectionPoint(22);
    try { v18(f1, v18); } catch (e) {}
FuzzerInjectionPoint(23);
    const v21 = [[v18]];
FuzzerInjectionPoint(24);
    const v22 = /0s4L/usy;
FuzzerInjectionPoint(25);
    function f23(a24, a25) {
FuzzerInjectionPoint(26);
        return v4;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    v22.valueOf = f23;
FuzzerInjectionPoint(29);
    Symbol.toPrimitive.description;
FuzzerInjectionPoint(30);
    Symbol.for();
FuzzerInjectionPoint(31);
    Math.LN2 = Math;
FuzzerInjectionPoint(32);
    const v31 = Math.log2(v22);
FuzzerInjectionPoint(33);
    v31 >>> v31;
FuzzerInjectionPoint(34);
    [f14,Map,v21];
FuzzerInjectionPoint(35);
    return f1;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
class C34 {

    constructor(a36, a37) {
FuzzerInjectionPoint(39);
        this.e(a36, this);
FuzzerInjectionPoint(40);
        f1(this, f1);
FuzzerInjectionPoint(41);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(42);
    }

    e = f1;

}
FuzzerInjectionPoint(45);
new C34(f1);
FuzzerInjectionPoint(46);
new C34(C0);