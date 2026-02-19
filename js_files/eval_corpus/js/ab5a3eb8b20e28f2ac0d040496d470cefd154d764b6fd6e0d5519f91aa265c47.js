
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Set();
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v2.delete(f3);
FuzzerInjectionPoint(5);
    } catch(e5) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    let [v6] = v2;
FuzzerInjectionPoint(8);
    const v12 = {

        p(a8, a9) {
FuzzerInjectionPoint(10);
            a9[0];
FuzzerInjectionPoint(11);
            let v11 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(12);
            return v11;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    try { v12.p(f3, 1073741824); } catch (e) {}
FuzzerInjectionPoint(16);
    const v15 = v12["p"]("p", "p");
FuzzerInjectionPoint(17);
    try { v15.valueOf(v15, v15, v15); } catch (e) {}
FuzzerInjectionPoint(18);
    const v17 = v15.dotAll;
FuzzerInjectionPoint(19);
    v17 ?? v17;
FuzzerInjectionPoint(20);
    const v20 = {

        get f() {
FuzzerInjectionPoint(22);
            return v2;
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    return f3;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v21 = f3();
FuzzerInjectionPoint(28);
f3();
FuzzerInjectionPoint(29);
const v23 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(30);
function f24(a25, a26) {
FuzzerInjectionPoint(31);
    %OptimizeFunctionOnNextCall(v21);
FuzzerInjectionPoint(32);
    v21();
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
v23.toString = f24;
FuzzerInjectionPoint(35);
class C28 extends Set {

    [v23] = v23;

}