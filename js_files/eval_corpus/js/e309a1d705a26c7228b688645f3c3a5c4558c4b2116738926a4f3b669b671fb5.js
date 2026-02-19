
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.g = a5;
FuzzerInjectionPoint(4);
    this.e = -62992n;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = new F3(-1024n, -62992n);
FuzzerInjectionPoint(7);
const v8 = new F3(-3n, -1024n);
FuzzerInjectionPoint(8);
class C9 extends F3 {

    static #b;

    valueOf(a11, a12) {
FuzzerInjectionPoint(11);
    }

    192 = -1024n;

    #g = -1024n;

    constructor(a14, a15) {
FuzzerInjectionPoint(15);
        let v17 = 4;
FuzzerInjectionPoint(16);
        let v18 = -13;
FuzzerInjectionPoint(17);
        v17--;
FuzzerInjectionPoint(18);
        ++v18;
FuzzerInjectionPoint(19);
        let v21 = v17 || -3n;
FuzzerInjectionPoint(20);
        const v22 = ++v21;
FuzzerInjectionPoint(21);
        Math.log2();
FuzzerInjectionPoint(22);
        Math.tan(v22);
FuzzerInjectionPoint(23);
        super(-62992n, -1024n);
FuzzerInjectionPoint(24);
        for (let v27 = 0; v27 < 32; v27++) {
FuzzerInjectionPoint(25);
            v7["p" + v27] = v27;
FuzzerInjectionPoint(26);
            class C31 extends Set {

            }
FuzzerInjectionPoint(28);
        }
FuzzerInjectionPoint(29);
    }

}
FuzzerInjectionPoint(31);
const v32 = new C9(v7, v7);
FuzzerInjectionPoint(32);
new C9();
FuzzerInjectionPoint(33);
new C9(v32, v8);
FuzzerInjectionPoint(34);
const v36 = {};
FuzzerInjectionPoint(35);
function f38() {
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
class C40 {

}