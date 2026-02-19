
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Set();
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v2.delete();
FuzzerInjectionPoint(5);
    } catch(e5) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    let [v6] = v2;
FuzzerInjectionPoint(8);
    v6 ?? v6;
FuzzerInjectionPoint(9);
    const v20 = {

        p(a9, a10) {
FuzzerInjectionPoint(11);
            const v11 = a9?.constructor;
FuzzerInjectionPoint(12);
            try { new v11(a10); } catch (e) {}
FuzzerInjectionPoint(13);
            a10--;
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
            try { v18.valueOf(); } catch (e) {}
FuzzerInjectionPoint(21);
            return v18;
FuzzerInjectionPoint(22);
        },

    };
FuzzerInjectionPoint(24);
    let v21;
FuzzerInjectionPoint(25);
    try { v21 = v20.p(f3, 1073741824); } catch (e) {}
FuzzerInjectionPoint(26);
    try { v21.valueOf(); } catch (e) {}
FuzzerInjectionPoint(27);
    const v24 = v20["p"]("p", "p");
FuzzerInjectionPoint(28);
    try { v24.valueOf(v20); } catch (e) {}
FuzzerInjectionPoint(29);
    let v26;
FuzzerInjectionPoint(30);
    try { v26 = v24.valueOf(); } catch (e) {}
FuzzerInjectionPoint(31);
    v26 >>> v26;
FuzzerInjectionPoint(32);
    v24.dotAll;
FuzzerInjectionPoint(33);
    const v30 = {

        get f() {
FuzzerInjectionPoint(35);
        },

    };
FuzzerInjectionPoint(37);
    return f3;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
const v31 = f3();
FuzzerInjectionPoint(40);
f3();
FuzzerInjectionPoint(41);
const v33 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(42);
function f34(a35, a36) {
FuzzerInjectionPoint(43);
    %OptimizeFunctionOnNextCall(v31);
FuzzerInjectionPoint(44);
    v31();
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
v33.toString = f34;
FuzzerInjectionPoint(47);
class C38 extends Set {

    [v33] = v33;

}