
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v2 = f1();
FuzzerInjectionPoint(8);
const v6 = new Set();
FuzzerInjectionPoint(9);
function f7() {
FuzzerInjectionPoint(10);
    try {
FuzzerInjectionPoint(11);
        v6.delete();
FuzzerInjectionPoint(12);
    } catch(e9) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    let [v10] = v6;
FuzzerInjectionPoint(15);
    const v32 = {

        p(a12, a13) {
FuzzerInjectionPoint(17);
            const v14 = a12?.constructor;
FuzzerInjectionPoint(18);
            try { new v14(v2); } catch (e) {}
FuzzerInjectionPoint(19);
            try { new v14(); } catch (e) {}
FuzzerInjectionPoint(20);
            ([]).fill(this, Symbol, 0.48545560648319674, 0.48545560648319674);
FuzzerInjectionPoint(21);
            const v23 = new BigUint64Array(3916);
FuzzerInjectionPoint(22);
            const v24 = v23[185];
FuzzerInjectionPoint(23);
            v24 >= v24;
FuzzerInjectionPoint(24);
            a13--;
FuzzerInjectionPoint(25);
            a12.e = a12;
FuzzerInjectionPoint(26);
            const v27 = a13[0];
FuzzerInjectionPoint(27);
            v27 ?? v27;
FuzzerInjectionPoint(28);
            v27 ^ v27;
FuzzerInjectionPoint(29);
            let v30 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(30);
            try { v30.valueOf(); } catch (e) {}
FuzzerInjectionPoint(31);
            return v30;
FuzzerInjectionPoint(32);
        },

    };
FuzzerInjectionPoint(34);
    let v33;
FuzzerInjectionPoint(35);
    try { v33 = v32.p(f7, 1073741824); } catch (e) {}
FuzzerInjectionPoint(36);
    try { v33.valueOf(); } catch (e) {}
FuzzerInjectionPoint(37);
    try { ("p").sup(); } catch (e) {}
FuzzerInjectionPoint(38);
    const v37 = v32["p"]("p", "p");
FuzzerInjectionPoint(39);
    try { v37.valueOf(); } catch (e) {}
FuzzerInjectionPoint(40);
    let v39;
FuzzerInjectionPoint(41);
    try { v39 = v37.valueOf(v32); } catch (e) {}
FuzzerInjectionPoint(42);
    class C40 {

    }
FuzzerInjectionPoint(44);
    try { BigInt64Array.from(v39); } catch (e) {}
FuzzerInjectionPoint(45);
    const v44 = new BigInt64Array(128);
FuzzerInjectionPoint(46);
    let v45 = v44[7];
FuzzerInjectionPoint(47);
    v45--;
FuzzerInjectionPoint(48);
    function f47(a48, a49) {
FuzzerInjectionPoint(49);
        a48.length;
FuzzerInjectionPoint(50);
        return v45.toString(a48);
FuzzerInjectionPoint(51);
    }
FuzzerInjectionPoint(52);
    let v52;
FuzzerInjectionPoint(53);
    try { v52 = f47(C40, v32, f0); } catch (e) {}
FuzzerInjectionPoint(54);
    v52 ?? v52;
FuzzerInjectionPoint(55);
    let v54;
FuzzerInjectionPoint(56);
    try { v54 = v37.valueOf(); } catch (e) {}
FuzzerInjectionPoint(57);
    -v54;
FuzzerInjectionPoint(58);
    v54 >>> v54;
FuzzerInjectionPoint(59);
    v37.dotAll;
FuzzerInjectionPoint(60);
    const v62 = {

        get f() {
FuzzerInjectionPoint(62);
            return this;
FuzzerInjectionPoint(63);
        },

        toString(a60, a61) {
FuzzerInjectionPoint(65);
            return v44;
FuzzerInjectionPoint(66);
        },

        264253359: -1377924912,

    };
FuzzerInjectionPoint(69);
    return f7;
FuzzerInjectionPoint(70);
}
FuzzerInjectionPoint(71);
const v63 = f7();
FuzzerInjectionPoint(72);
f7();
FuzzerInjectionPoint(73);
const v65 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(74);
function f66(a67, a68) {
FuzzerInjectionPoint(75);
    %OptimizeFunctionOnNextCall(v63);
FuzzerInjectionPoint(76);
    v63();
FuzzerInjectionPoint(77);
}
FuzzerInjectionPoint(78);
v65.toString = f66;
FuzzerInjectionPoint(79);
class C70 extends Set {

    [v65] = v65;

}