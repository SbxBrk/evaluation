
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /q(?:ab){4,7}/dvgy;
FuzzerInjectionPoint(2);
const v1 = /i(x)(x)(x)(x)(x)(x)(x)(x)(x)(x)\11/dsgi;
FuzzerInjectionPoint(3);
const v2 = /O/mdvg;
FuzzerInjectionPoint(4);
function F3(a5, a6) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    const v7 = this?.constructor;
FuzzerInjectionPoint(7);
    try { new v7(this, this); } catch (e) {}
FuzzerInjectionPoint(8);
    try { a6.toString(); } catch (e) {}
FuzzerInjectionPoint(9);
    this.g = a5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v10 = new F3(v1, v2);
FuzzerInjectionPoint(12);
const v11 = new F3(v0, v2);
FuzzerInjectionPoint(13);
const v12 = new F3(v1, v2);
FuzzerInjectionPoint(14);
v12.b = v12;
FuzzerInjectionPoint(15);
function f13(a14, a15, a16, a17) {
FuzzerInjectionPoint(16);
    const v25 = {

        m(a19, a20, a21, a22) {
FuzzerInjectionPoint(18);
            v0 ^ a19;
FuzzerInjectionPoint(19);
            try { F3(a17, v1); } catch (e) {}
FuzzerInjectionPoint(20);
            return v2;
FuzzerInjectionPoint(21);
        },

        g: a14,

        [a17]: v2,

        b: v0,

        264253359: a15,

        h: F3,

        ...a14,

    };
FuzzerInjectionPoint(29);
    return v25;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f13(v11, v12, v11, v1)[264253359];
FuzzerInjectionPoint(32);
f13(v10, f13(v10, v11, v10, v1), v11, v2);
FuzzerInjectionPoint(33);
let v30 = -4.783644909727003;
FuzzerInjectionPoint(34);
function f31(a32, a33, a34) {
FuzzerInjectionPoint(35);
    const v39 = {

        n(a36, a37) {
FuzzerInjectionPoint(37);
            ++v30;
FuzzerInjectionPoint(38);
            return a32;
FuzzerInjectionPoint(39);
        },

    };
FuzzerInjectionPoint(41);
    return f31;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
([v30,f31])[1];