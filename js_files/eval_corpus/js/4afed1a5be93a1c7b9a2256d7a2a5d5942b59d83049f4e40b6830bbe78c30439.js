
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = -14;
FuzzerInjectionPoint(4);
    this.g = -14;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
const v4 = new F0();
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);
class C9 extends F0 {

    static ["bigint"];

    static a = "value";

    static get d() {
FuzzerInjectionPoint(13);
        const v14 = 45424 << v4;
FuzzerInjectionPoint(14);
        let v15 = v14 << v14;
FuzzerInjectionPoint(15);
        const v16 = +-1159378079;
FuzzerInjectionPoint(16);
        v15++;
FuzzerInjectionPoint(17);
        Math.imul(v16, v14);
FuzzerInjectionPoint(18);
        ~v4;
FuzzerInjectionPoint(19);
        return v4;
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
new C9();
FuzzerInjectionPoint(23);
const v21 = new C9();
FuzzerInjectionPoint(24);
const v22 = new C9();
FuzzerInjectionPoint(25);
class C23 extends C9 {

    static #p(a25, a26) {
FuzzerInjectionPoint(27);
        const t26 = v22 || this;
FuzzerInjectionPoint(28);
        t26[169] = v4;
FuzzerInjectionPoint(29);
        [4,9007199254740990,25724,-9007199254740991];
FuzzerInjectionPoint(30);
        [257,-256,65537,3,871881538,-50791,4096,-9007199254740990,64];
FuzzerInjectionPoint(31);
        [129,64,-1892343078,-1];
FuzzerInjectionPoint(32);
        return v3;
FuzzerInjectionPoint(33);
    }

    static #f = C9;

    static #g;

    g;

    static #d = v21;

    ["bigint"] = v22;

}
FuzzerInjectionPoint(40);
new C23();
FuzzerInjectionPoint(41);
new C23();
FuzzerInjectionPoint(42);
new C23();
FuzzerInjectionPoint(43);
function f34() {
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
const v35 = f34();
FuzzerInjectionPoint(46);
for (const v37 in "toTimeString") {
FuzzerInjectionPoint(47);
    function F38(a40, a41, a42) {
FuzzerInjectionPoint(48);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(49);
        const v43 = this?.__defineGetter__;
FuzzerInjectionPoint(50);
        try { new v43(v35, F38); } catch (e) {}
FuzzerInjectionPoint(51);
        this.f = v37;
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    for (let v45 = 0; v45 < 100; v45++) {
FuzzerInjectionPoint(54);
        f34();
FuzzerInjectionPoint(55);
    }
FuzzerInjectionPoint(56);
    new C23();
FuzzerInjectionPoint(57);
    function F48(a50, a51) {
FuzzerInjectionPoint(58);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(59);
        this.d = v37;
FuzzerInjectionPoint(60);
        this.f = v4;
FuzzerInjectionPoint(61);
    }
FuzzerInjectionPoint(62);
    new F48(v4, "bigint");
FuzzerInjectionPoint(63);
    new F48(C9, "toTimeString");
FuzzerInjectionPoint(64);
    new F48(F48, "toTimeString");
FuzzerInjectionPoint(65);
    const v55 = new F38();
FuzzerInjectionPoint(66);
    new F38();
FuzzerInjectionPoint(67);
    new F38(v37, v55);
FuzzerInjectionPoint(68);
    new F38();
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308])[8];
FuzzerInjectionPoint(71);
function f61(a62, a63, a64) {
FuzzerInjectionPoint(72);
    class C65 {

        constructor(a67) {
FuzzerInjectionPoint(74);
            super.e;
FuzzerInjectionPoint(75);
        }

    }
FuzzerInjectionPoint(77);
    new C65();
FuzzerInjectionPoint(78);
    const v70 = {};
FuzzerInjectionPoint(79);
}
FuzzerInjectionPoint(80);
f61(f61);
FuzzerInjectionPoint(81);
f61();
FuzzerInjectionPoint(82);
%OptimizeMaglevOnNextCall(f61);
FuzzerInjectionPoint(83);
f61();