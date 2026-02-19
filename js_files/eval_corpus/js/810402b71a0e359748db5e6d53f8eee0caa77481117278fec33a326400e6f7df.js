
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(2);
    const t1 = Math.constructor;
FuzzerInjectionPoint(3);
    t1("flags").includes();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v12 = f4(f4(f4, f4, "flags"));
FuzzerInjectionPoint(6);
const v14 = new Set();
FuzzerInjectionPoint(7);
function f15() {
FuzzerInjectionPoint(8);
    v14.delete();
FuzzerInjectionPoint(9);
    let [v17] = v14;
FuzzerInjectionPoint(10);
    const v32 = {

        p(a19, a20) {
FuzzerInjectionPoint(12);
            const v21 = a19.constructor;
FuzzerInjectionPoint(13);
            try { new v21(); } catch (e) {}
FuzzerInjectionPoint(14);
            a20--;
FuzzerInjectionPoint(15);
            const v24 = a20[0];
FuzzerInjectionPoint(16);
            v24 ?? v24;
FuzzerInjectionPoint(17);
            const v26 = v24 ?? v24;
FuzzerInjectionPoint(18);
            v26 ?? v26;
FuzzerInjectionPoint(19);
            const v28 = v24 ?? v24;
FuzzerInjectionPoint(20);
            v28 ?? v28;
FuzzerInjectionPoint(21);
            let v30 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(22);
            try { v30.valueOf(); } catch (e) {}
FuzzerInjectionPoint(23);
            return v30;
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    const v35 = v32["p"]("p", "p").valueOf(v17, v14, v12);
FuzzerInjectionPoint(27);
    const v36 = v35 > v35;
FuzzerInjectionPoint(28);
    try { v36.valueOf(); } catch (e) {}
FuzzerInjectionPoint(29);
    return f15;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v38 = f15();
FuzzerInjectionPoint(32);
f15();
FuzzerInjectionPoint(33);
const v40 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(34);
function f41(a42, a43) {
FuzzerInjectionPoint(35);
    %OptimizeFunctionOnNextCall(v38);
FuzzerInjectionPoint(36);
    v38();
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
v40.toString = f41;
FuzzerInjectionPoint(39);
class C45 extends Set {

    [v40] = v40;

}