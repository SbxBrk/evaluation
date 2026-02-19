
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = "function";
FuzzerInjectionPoint(2);
const v3 = v2[9];
FuzzerInjectionPoint(3);
v3 ?? v3;
FuzzerInjectionPoint(4);
-4096 | -4096;
FuzzerInjectionPoint(5);
1000000000.0 >>> 1000000000.0;
FuzzerInjectionPoint(6);
class C13 {

    #n(a15) {
FuzzerInjectionPoint(8);
        const v17 = a15 == v2 ? a15 : v2;
FuzzerInjectionPoint(9);
        try {
FuzzerInjectionPoint(10);
            v2.#n(a15, -38777, v2, this, v17);
FuzzerInjectionPoint(11);
        } catch(e19) {
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return v2;
FuzzerInjectionPoint(14);
    }

    static [1000.0] = -38777;

    3611876434 = -38777;

    get b() {
FuzzerInjectionPoint(18);
        super[C13] = 1000.0;
FuzzerInjectionPoint(19);
        v2 &= this;
FuzzerInjectionPoint(20);
        return 1000.0;
FuzzerInjectionPoint(21);
    }

    static #g;

    static #c;

}
FuzzerInjectionPoint(25);
new C13();
FuzzerInjectionPoint(26);
new C13();
FuzzerInjectionPoint(27);
new C13();
FuzzerInjectionPoint(28);
8 / 8;
FuzzerInjectionPoint(29);
7n ^ 7n;
FuzzerInjectionPoint(30);
-4294967297n ^ -4294967297n;
FuzzerInjectionPoint(31);
function F36(a38) {
FuzzerInjectionPoint(32);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(33);
    const v39 = this?.constructor;
FuzzerInjectionPoint(34);
    v39.a = v39;
FuzzerInjectionPoint(35);
    try { new v39(a38); } catch (e) {}
FuzzerInjectionPoint(36);
    this.b = a38;
FuzzerInjectionPoint(37);
    this.a = a38;
FuzzerInjectionPoint(38);
    this.e = -4294967297n;

}
FuzzerInjectionPoint(40);
const v41 = new F36(F36);
FuzzerInjectionPoint(41);
new F36(-429249160n);
FuzzerInjectionPoint(42);
const v43 = new F36();
FuzzerInjectionPoint(43);
function f44(a45, a46, a47, a48) {
FuzzerInjectionPoint(44);
    a46[Symbol.toStringTag] = 7n;
FuzzerInjectionPoint(45);
    const v51 = a46?.b;
FuzzerInjectionPoint(46);
    try { new v51(); } catch (e) {}
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f44(7n, v41);
FuzzerInjectionPoint(49);
f44(7n, v41, v43);