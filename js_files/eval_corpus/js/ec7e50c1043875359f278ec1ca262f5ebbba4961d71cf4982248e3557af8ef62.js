
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(128);
FuzzerInjectionPoint(2);
v2[7];
FuzzerInjectionPoint(3);
new Uint32Array(256);
FuzzerInjectionPoint(4);
const v10 = new Set();
FuzzerInjectionPoint(5);
function f11() {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        v10.delete(f11);
FuzzerInjectionPoint(8);
    } catch(e13) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    let [v14] = v10;
FuzzerInjectionPoint(11);
    const v21 = {

        p(a16, a17) {
FuzzerInjectionPoint(13);
            a17 - a17;
FuzzerInjectionPoint(14);
            a17[0];
FuzzerInjectionPoint(15);
            let v20 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(16);
            v20.dotAll = a17;
FuzzerInjectionPoint(17);
            return v20;
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    let v22;
FuzzerInjectionPoint(21);
    try { v22 = v21.p(f11, 1073741824); } catch (e) {}
FuzzerInjectionPoint(22);
    v22.dotAll;
FuzzerInjectionPoint(23);
    const v25 = v21["p"]("p", "p");
FuzzerInjectionPoint(24);
    try { v25.valueOf(v25, v25, v25); } catch (e) {}
FuzzerInjectionPoint(25);
    const v27 = v25.dotAll;
FuzzerInjectionPoint(26);
    v27 ?? v27;
FuzzerInjectionPoint(27);
    const v30 = {

        get f() {
FuzzerInjectionPoint(29);
        },

    };
FuzzerInjectionPoint(31);
    return f11;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
const v31 = f11();
FuzzerInjectionPoint(34);
f11();
FuzzerInjectionPoint(35);
const v33 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(36);
function f34(a35, a36) {
FuzzerInjectionPoint(37);
    %OptimizeFunctionOnNextCall(v31);
FuzzerInjectionPoint(38);
    v31();
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
v33.toString = f34;
FuzzerInjectionPoint(41);
class C38 extends Set {

    [v33] = v33;

}