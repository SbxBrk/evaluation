
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Set();
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v3.delete();
FuzzerInjectionPoint(5);
    } catch(e6) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    let [v7] = v3;
FuzzerInjectionPoint(8);
    const v14 = {

        p(a9, a10) {
FuzzerInjectionPoint(10);
            a9.e = 168;
FuzzerInjectionPoint(11);
            v7 ?? a10[0];
FuzzerInjectionPoint(12);
            let v13 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(13);
            return v13;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    try { v14.p(f4, 1073741824); } catch (e) {}
FuzzerInjectionPoint(17);
    const v17 = v14["p"]("p", "p");
FuzzerInjectionPoint(18);
    let v18;
FuzzerInjectionPoint(19);
    try { v18 = v17.valueOf(); } catch (e) {}
FuzzerInjectionPoint(20);
    v18 >>> v18;
FuzzerInjectionPoint(21);
    v17.dotAll;
FuzzerInjectionPoint(22);
    const v22 = {

        get f() {
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    return f4;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v23 = f4();
FuzzerInjectionPoint(29);
f4();
FuzzerInjectionPoint(30);
const v25 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(31);
function f26(a27, a28) {
FuzzerInjectionPoint(32);
    %OptimizeFunctionOnNextCall(v23);
FuzzerInjectionPoint(33);
    v23();
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
v25.toString = f26;
FuzzerInjectionPoint(36);
class C30 extends Set {

    [v25] = v25;

}