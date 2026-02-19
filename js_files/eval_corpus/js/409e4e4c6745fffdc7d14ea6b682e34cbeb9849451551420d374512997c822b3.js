
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v7 = {

        p(a4, a5) {
FuzzerInjectionPoint(6);
            let v6 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(7);
            return v6;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    ("p").replace().valueOf();
FuzzerInjectionPoint(11);
    const v11 = v7["p"]();
FuzzerInjectionPoint(12);
    const v12 = v11.constructor;
FuzzerInjectionPoint(13);
    const v13 = v12.bind(v7, v12);
FuzzerInjectionPoint(14);
    let v14;
FuzzerInjectionPoint(15);
    try { v14 = v13(); } catch (e) {}
FuzzerInjectionPoint(16);
    v13.d = v13;
FuzzerInjectionPoint(17);
    new Uint8ClampedArray();
FuzzerInjectionPoint(18);
    class C18 {

        static m(a20, a21) {
FuzzerInjectionPoint(20);
        }

        static ["m"];

    }
FuzzerInjectionPoint(23);
    new Float64Array(v14, v12, v11);
FuzzerInjectionPoint(24);
    new Uint16Array();
FuzzerInjectionPoint(25);
    new Int16Array(272);
FuzzerInjectionPoint(26);
    new Int8Array(2255);
FuzzerInjectionPoint(27);
    new Int8Array(C0);
FuzzerInjectionPoint(28);
    const h = v13;
FuzzerInjectionPoint(29);
    [2.2250738585072014e-308,-558548.2736984589,-0.0,1.0,738198.5068017766,-2.548693797658464,1.4595911108453153e+308,NaN,-1000.0,4.0];
FuzzerInjectionPoint(30);
    return f2;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f2();
FuzzerInjectionPoint(33);
const v35 = f2();
FuzzerInjectionPoint(34);
%OptimizeFunctionOnNextCall(v35);
FuzzerInjectionPoint(35);
v35();