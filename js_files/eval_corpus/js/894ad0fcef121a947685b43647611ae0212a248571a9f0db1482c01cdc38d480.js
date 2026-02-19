
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5) {
FuzzerInjectionPoint(3);
        this.toString = a5;
FuzzerInjectionPoint(4);
        try { new a5(-4294967295, -4, -1315186092, -4, a5); } catch (e) {}
FuzzerInjectionPoint(5);
    }

    static #c = -4294967295;

}
FuzzerInjectionPoint(8);
const v10 = new C3();
FuzzerInjectionPoint(9);
new BigUint64Array();
FuzzerInjectionPoint(10);
new Int32Array();
FuzzerInjectionPoint(11);
/q(?:ab){4,7}/dvgy;
FuzzerInjectionPoint(12);
const v20 = /i(x)(x)(x)(x)(x)(x)(x)(x)(x)(x)\11/dsgi;
FuzzerInjectionPoint(13);
const v21 = /O/mdvg;
FuzzerInjectionPoint(14);
function F22(a24, a25) {
FuzzerInjectionPoint(15);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
    const v26 = this?.constructor;
FuzzerInjectionPoint(17);
    try { new v26(this, this); } catch (e) {}
FuzzerInjectionPoint(18);
    try { a25.toString(); } catch (e) {}
FuzzerInjectionPoint(19);
    this.g = a24;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v29 = new C3(v20, v21);
FuzzerInjectionPoint(22);
const v30 = new F22();
FuzzerInjectionPoint(23);
const v31 = new F22(v20, v21);
FuzzerInjectionPoint(24);
function f32(a33, a34, a35, a36) {
FuzzerInjectionPoint(25);
    return { [a36]: v21, 264253359: a34, h: F22 };
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f32(v10, v31, v30, v20);
FuzzerInjectionPoint(28);
v10[264253359];
FuzzerInjectionPoint(29);
f32(v29, f32(v29, v30), v30, v21);
FuzzerInjectionPoint(30);
let v42 = -4.783644909727003;
FuzzerInjectionPoint(31);
function f43(a44, a45, a46) {
FuzzerInjectionPoint(32);
    const v51 = {

        n(a48, a49) {
FuzzerInjectionPoint(34);
            ++v42;
FuzzerInjectionPoint(35);
            return a44;
FuzzerInjectionPoint(36);
        },

    };
FuzzerInjectionPoint(38);
    return f43;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
([v42,f43])[1];