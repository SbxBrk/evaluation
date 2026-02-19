
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-6.593385870409834,-1000000.0,-1000000000.0,-3.650073550841391];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function F4(a6, a7, a8) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
let v9 = new F4(-4294967297, v0, -4294967297);
FuzzerInjectionPoint(9);
function f11() {
FuzzerInjectionPoint(10);
    const v12 = Set[0];
FuzzerInjectionPoint(11);
    const v13 = v12 & v12;
FuzzerInjectionPoint(12);
    const v14 = v12 ?? v12;
FuzzerInjectionPoint(13);
    const v29 = {

        p(a16, a17) {
FuzzerInjectionPoint(15);
            function F18(a20, a21, a22, a23) {
FuzzerInjectionPoint(16);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
                this.b = a21;
FuzzerInjectionPoint(18);
                this.f = v13;
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            new F18(v14, v9);
FuzzerInjectionPoint(21);
            new F18(-4294967297, v9);
FuzzerInjectionPoint(22);
            const t7 = a16.constructor;
FuzzerInjectionPoint(23);
            const v27 = t7();
FuzzerInjectionPoint(24);
            if (v12) {
FuzzerInjectionPoint(25);
                f1 = v0;
FuzzerInjectionPoint(26);
            } else {
FuzzerInjectionPoint(27);
                v9--;
FuzzerInjectionPoint(28);
            }
FuzzerInjectionPoint(29);
            return v27;
FuzzerInjectionPoint(30);
        },

    };
FuzzerInjectionPoint(32);
    v29.p(f11);
FuzzerInjectionPoint(33);
    v29["p"]("p");
FuzzerInjectionPoint(34);
    return f11;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const v33 = f11();
FuzzerInjectionPoint(37);
f11();
FuzzerInjectionPoint(38);
const v35 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(39);
function f36(a37, a38) {
FuzzerInjectionPoint(40);
    %OptimizeFunctionOnNextCall(v33);
FuzzerInjectionPoint(41);
    v33();
FuzzerInjectionPoint(42);
    return a38;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
v35.toString = f36;
FuzzerInjectionPoint(45);
class C40 extends Set {

    [v35] = v35;

}