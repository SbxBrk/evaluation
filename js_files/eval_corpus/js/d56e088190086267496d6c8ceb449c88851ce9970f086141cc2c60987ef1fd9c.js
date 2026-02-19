
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    b = 11;

    p(a5, a6) {
FuzzerInjectionPoint(4);
        this.h = this;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v7 = new C3();
FuzzerInjectionPoint(8);
const v8 = new C3();
FuzzerInjectionPoint(9);
Object.defineProperty(v8, "h", { value: 128 });
FuzzerInjectionPoint(10);
function f9() {
FuzzerInjectionPoint(11);
    const v14 = {

        p(a11, a12) {
FuzzerInjectionPoint(13);
            v8.p();
FuzzerInjectionPoint(14);
            return C3;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    try { v14.p(); } catch (e) {}
FuzzerInjectionPoint(18);
    return f9;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v16 = f9();
FuzzerInjectionPoint(21);
const v18 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(22);
v7.b += 6.9362981160541;
FuzzerInjectionPoint(23);
function f19(a20, a21) {
FuzzerInjectionPoint(24);
    v16();
FuzzerInjectionPoint(25);
    return a20;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
v18.toString = f19;
FuzzerInjectionPoint(28);
class C23 extends Set {

    [v18] = v18;

}