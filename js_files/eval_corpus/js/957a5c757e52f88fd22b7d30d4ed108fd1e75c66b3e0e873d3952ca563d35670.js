
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float32Array(7);
FuzzerInjectionPoint(2);
255 >>> 255;
FuzzerInjectionPoint(3);
let v8 = 1073741824;
FuzzerInjectionPoint(4);
v8--;
FuzzerInjectionPoint(5);
const v12 = new Set();
FuzzerInjectionPoint(6);
function f13() {
FuzzerInjectionPoint(7);
    try {
FuzzerInjectionPoint(8);
        v12.delete();
FuzzerInjectionPoint(9);
    } catch(e15) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    let [v16] = v12;
FuzzerInjectionPoint(12);
    const v26 = {

        __proto__: 1000,

        f: v16,

        get a() {
FuzzerInjectionPoint(16);
        },

        p(a19, a20) {
FuzzerInjectionPoint(18);
            a20 >> a20;
FuzzerInjectionPoint(19);
            const v22 = a20[0];
FuzzerInjectionPoint(20);
            const v23 = v22 ?? v22;
FuzzerInjectionPoint(21);
            v23 ?? v23;
FuzzerInjectionPoint(22);
            let v25 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    v26.e = v26;
FuzzerInjectionPoint(26);
    try { v26.p(f13, v8); } catch (e) {}
FuzzerInjectionPoint(27);
    v26["p"]("p", "p");
FuzzerInjectionPoint(28);
    class C30 {

    }
FuzzerInjectionPoint(30);
    Float64Array.prototype = Float64Array;
FuzzerInjectionPoint(31);
    new Float64Array();
FuzzerInjectionPoint(32);
    return f13;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
const v34 = f13();
FuzzerInjectionPoint(35);
f13();
FuzzerInjectionPoint(36);
const v36 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(37);
function f37(a38, a39) {
FuzzerInjectionPoint(38);
    %OptimizeFunctionOnNextCall(v34);
FuzzerInjectionPoint(39);
    v34();
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
v36.toString = f37;
FuzzerInjectionPoint(42);
class C41 extends Set {

    [v36] = v36;

}