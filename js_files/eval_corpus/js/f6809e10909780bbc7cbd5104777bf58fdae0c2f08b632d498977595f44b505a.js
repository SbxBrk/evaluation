
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    p(a3, a4) {
FuzzerInjectionPoint(3);
        let v5 = 10;
FuzzerInjectionPoint(4);
        for (; v5--;) {
FuzzerInjectionPoint(5);
            const t4 = "I";
FuzzerInjectionPoint(6);
            delete t4[9];
FuzzerInjectionPoint(7);
            ("255").concat();
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v10 = new C1();
FuzzerInjectionPoint(12);
function f11() {
FuzzerInjectionPoint(13);
    const v16 = {

        p(a13, a14) {
FuzzerInjectionPoint(15);
            v10.p();
FuzzerInjectionPoint(16);
            return a13;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    try { v16.p(v10); } catch (e) {}
FuzzerInjectionPoint(20);
    return f11;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v18 = f11();
FuzzerInjectionPoint(23);
f11();
FuzzerInjectionPoint(24);
const v21 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(25);
function f22(a23, a24) {
FuzzerInjectionPoint(26);
    %OptimizeFunctionOnNextCall(v18);
FuzzerInjectionPoint(27);
    v18();
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
v21.toString = f22;
FuzzerInjectionPoint(30);
class C26 extends Set {

    [v21] = v21;

}