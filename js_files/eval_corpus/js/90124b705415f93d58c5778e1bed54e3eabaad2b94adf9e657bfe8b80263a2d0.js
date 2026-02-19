
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
f0();
FuzzerInjectionPoint(4);
class C5 extends f0 {

    get h() {
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
class C7 {

}
FuzzerInjectionPoint(10);
const v10 = new Set();
FuzzerInjectionPoint(11);
function f11() {
FuzzerInjectionPoint(12);
    let [v12] = v10;
FuzzerInjectionPoint(13);
    const v26 = {

        p(a14, a15) {
FuzzerInjectionPoint(15);
            const v16 = a14?.toString;
FuzzerInjectionPoint(16);
            try { new v16(); } catch (e) {}
FuzzerInjectionPoint(17);
            a15 + a15;
FuzzerInjectionPoint(18);
            const v19 = a14?.constructor;
FuzzerInjectionPoint(19);
            try { new v19(a15); } catch (e) {}
FuzzerInjectionPoint(20);
            a14.e = a14;
FuzzerInjectionPoint(21);
            const v21 = a15[0];
FuzzerInjectionPoint(22);
            v21 ?? v21;
FuzzerInjectionPoint(23);
            v21 ?? v21;
FuzzerInjectionPoint(24);
            v21 ?? v21;
FuzzerInjectionPoint(25);
            let v25 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(26);
            return v25;
FuzzerInjectionPoint(27);
        },

    };
FuzzerInjectionPoint(29);
    v26.p(f11, 1073741824).valueOf();
FuzzerInjectionPoint(30);
    try { ("p").lastIndexOf(v12); } catch (e) {}
FuzzerInjectionPoint(31);
    const v31 = v26["p"]("p", "p");
FuzzerInjectionPoint(32);
    const v32 = v31?.valueOf;
FuzzerInjectionPoint(33);
    try { v32(); } catch (e) {}
FuzzerInjectionPoint(34);
    let v34;
FuzzerInjectionPoint(35);
    try { v34 = v31.valueOf(); } catch (e) {}
FuzzerInjectionPoint(36);
    v34 - v34;
FuzzerInjectionPoint(37);
    v34 >>> v34;
FuzzerInjectionPoint(38);
    v31.dotAll;
FuzzerInjectionPoint(39);
    return f11;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
const v38 = f11();
FuzzerInjectionPoint(42);
f11();
FuzzerInjectionPoint(43);
const v40 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(44);
function f41(a42, a43) {
FuzzerInjectionPoint(45);
    a42 ?? a42;
FuzzerInjectionPoint(46);
    %OptimizeFunctionOnNextCall(v38);
FuzzerInjectionPoint(47);
    v38();
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
v40.toString = f41;
FuzzerInjectionPoint(50);
class C46 extends Set {

    [v40] = v40;

}