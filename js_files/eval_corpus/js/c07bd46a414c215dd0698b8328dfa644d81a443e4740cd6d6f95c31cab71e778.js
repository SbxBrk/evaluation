
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Set();
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v3.delete(f4);
FuzzerInjectionPoint(5);
    } catch(e6) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    let [v7] = v3;
FuzzerInjectionPoint(8);
    const v13 = {

        p(a9, a10) {
FuzzerInjectionPoint(10);
            a10[2444361897];
FuzzerInjectionPoint(11);
            let v12 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(12);
            v12.dotAll = 3054;
FuzzerInjectionPoint(13);
            return v12;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    try { v13.p(f4, 1073741824); } catch (e) {}
FuzzerInjectionPoint(17);
    const v16 = v13["p"]("p", "p");
FuzzerInjectionPoint(18);
    try { v16.valueOf(v16, v16, v16); } catch (e) {}
FuzzerInjectionPoint(19);
    v16.dotAll;
FuzzerInjectionPoint(20);
    const v20 = {

        get f() {
FuzzerInjectionPoint(22);
        },

    };
FuzzerInjectionPoint(24);
    return f4;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v21 = f4();
FuzzerInjectionPoint(27);
f4();
FuzzerInjectionPoint(28);
const v23 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(29);
function f24(a25, a26) {
FuzzerInjectionPoint(30);
    %OptimizeFunctionOnNextCall(v21);
FuzzerInjectionPoint(31);
    v21();
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
v23.toString = f24;
FuzzerInjectionPoint(34);
class C28 extends Set {

    [v23] = v23;

}