
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?:a+)?pfoo(?<!bar)baz/udsgi;
FuzzerInjectionPoint(2);
const v3 = new Set();
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    v3.delete(f4);
FuzzerInjectionPoint(5);
    let [v6] = v3;
FuzzerInjectionPoint(6);
    const v21 = {

        get a() {
FuzzerInjectionPoint(8);
            return v3;
FuzzerInjectionPoint(9);
        },

        p(a9, a10) {
FuzzerInjectionPoint(11);
            this.f = this;
FuzzerInjectionPoint(12);
            const v12 = a9.name?.split;
FuzzerInjectionPoint(13);
            try { v12(v0); } catch (e) {}
FuzzerInjectionPoint(14);
            a9.e = a9;
FuzzerInjectionPoint(15);
            const v14 = a10[0];
FuzzerInjectionPoint(16);
            v14 ?? v14;
FuzzerInjectionPoint(17);
            const v16 = v14 ?? v14;
FuzzerInjectionPoint(18);
            v16 ?? v16;
FuzzerInjectionPoint(19);
            let v18 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(20);
            let v19;
FuzzerInjectionPoint(21);
            try { v19 = v18.type(); } catch (e) {}
FuzzerInjectionPoint(22);
            try { v19.valueOf(); } catch (e) {}
FuzzerInjectionPoint(23);
            return v18;
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    let v22;
FuzzerInjectionPoint(27);
    try { v22 = v21.p(f4, 1073741824); } catch (e) {}
FuzzerInjectionPoint(28);
    const v23 = v22?.__defineGetter__;
FuzzerInjectionPoint(29);
    try { v23(); } catch (e) {}
FuzzerInjectionPoint(30);
    try { v22.valueOf(); } catch (e) {}
FuzzerInjectionPoint(31);
    const v27 = v21["p"]("p", "p");
FuzzerInjectionPoint(32);
    v27.__proto__;
FuzzerInjectionPoint(33);
    let v29;
FuzzerInjectionPoint(34);
    try { v29 = v27.valueOf(); } catch (e) {}
FuzzerInjectionPoint(35);
    v29 >> v29;
FuzzerInjectionPoint(36);
    let v31;
FuzzerInjectionPoint(37);
    try { v31 = v27.valueOf(); } catch (e) {}
FuzzerInjectionPoint(38);
    v31 <= v31;
FuzzerInjectionPoint(39);
    let v33;
FuzzerInjectionPoint(40);
    try { v33 = v27.valueOf(); } catch (e) {}
FuzzerInjectionPoint(41);
    v33 >>> v33;
FuzzerInjectionPoint(42);
    const v36 = {

        get f() {
FuzzerInjectionPoint(44);
            return Set;
FuzzerInjectionPoint(45);
        },

    };
FuzzerInjectionPoint(47);
    try { v36.toString(); } catch (e) {}
FuzzerInjectionPoint(48);
    class C38 {

    }
FuzzerInjectionPoint(50);
    let v39;
FuzzerInjectionPoint(51);
    try { v39 = new C38(); } catch (e) {}
FuzzerInjectionPoint(52);
    const v40 = v39.constructor;
FuzzerInjectionPoint(53);
    try { v40(); } catch (e) {}
FuzzerInjectionPoint(54);
    return f4;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
const v42 = f4();
FuzzerInjectionPoint(57);
f4();
FuzzerInjectionPoint(58);
const v44 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(59);
function f45(a46, a47) {
FuzzerInjectionPoint(60);
    %OptimizeFunctionOnNextCall(v42);
FuzzerInjectionPoint(61);
    v42();
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
v44.toString = f45;
FuzzerInjectionPoint(64);
class C49 extends Set {

    [v44] = v44;

}