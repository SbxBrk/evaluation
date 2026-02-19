
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let [v3] = v1;
FuzzerInjectionPoint(4);
    const v6 = new Uint32Array();
FuzzerInjectionPoint(5);
    v6[85] |= 65535;
FuzzerInjectionPoint(6);
    const v17 = {

        p(a8, a9) {
FuzzerInjectionPoint(8);
            function f11(a12, a13) {
FuzzerInjectionPoint(9);
                ("undefined").constructor.fromCharCode(a12);
FuzzerInjectionPoint(10);
                return Set;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            const v16 = f11(f11);
FuzzerInjectionPoint(13);
            %OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(14);
            return v16;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    v17.p(Uint32Array, f2, Set, v1);
FuzzerInjectionPoint(18);
    v17["p"]();
FuzzerInjectionPoint(19);
    return f2;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v21 = f2();
FuzzerInjectionPoint(22);
f2();
FuzzerInjectionPoint(23);
const v23 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(24);
function f24(a25, a26) {
FuzzerInjectionPoint(25);
    %OptimizeFunctionOnNextCall(v21);
FuzzerInjectionPoint(26);
    v21();
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
v23.toString = f24;
FuzzerInjectionPoint(29);
class C28 extends Set {

    [v23] = v23;

}