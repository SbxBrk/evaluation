
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const t3 = Math.constructor;
FuzzerInjectionPoint(5);
    const v7 = t3("flags");
FuzzerInjectionPoint(6);
    v7.charCodeAt(a4);
FuzzerInjectionPoint(7);
    v7.includes("flags");
FuzzerInjectionPoint(8);
    return a5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f2();
FuzzerInjectionPoint(11);
const v11 = f2();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(13);
const v12 = f2(v11, v10, f2);
FuzzerInjectionPoint(14);
const v14 = new Set();
FuzzerInjectionPoint(15);
function f15() {
FuzzerInjectionPoint(16);
    let [v16] = v14;
FuzzerInjectionPoint(17);
    const v34 = {

        p(a18, a19) {
FuzzerInjectionPoint(19);
            a18.name = a18;
FuzzerInjectionPoint(20);
            const v20 = a18.constructor;
FuzzerInjectionPoint(21);
            let v21;
FuzzerInjectionPoint(22);
            try { v21 = v20(); } catch (e) {}
FuzzerInjectionPoint(23);
            v21.arguments = v21;
FuzzerInjectionPoint(24);
            a19--;
FuzzerInjectionPoint(25);
            const v23 = a19[0];
FuzzerInjectionPoint(26);
            const v24 = v23 ?? v23;
FuzzerInjectionPoint(27);
            v24 ?? v24;
FuzzerInjectionPoint(28);
            const v26 = v23 ?? v23;
FuzzerInjectionPoint(29);
            const v27 = v26 ?? v26;
FuzzerInjectionPoint(30);
            v27 ?? v27;
FuzzerInjectionPoint(31);
            const v29 = v23 ?? v23;
FuzzerInjectionPoint(32);
            v29 ?? v29;
FuzzerInjectionPoint(33);
            v29 ?? v29;
FuzzerInjectionPoint(34);
            let v32 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(35);
            try { v32.valueOf(); } catch (e) {}
FuzzerInjectionPoint(36);
            return v32;
FuzzerInjectionPoint(37);
        },

    };
FuzzerInjectionPoint(39);
    let v35;
FuzzerInjectionPoint(40);
    try { v35 = v34.propertyIsEnumerable(); } catch (e) {}
FuzzerInjectionPoint(41);
    let v36;
FuzzerInjectionPoint(42);
    try { v36 = v34.p(f15); } catch (e) {}
FuzzerInjectionPoint(43);
    const v37 = v36?.constructor;
FuzzerInjectionPoint(44);
    let v38;
FuzzerInjectionPoint(45);
    try { v38 = v37(v36, v16, v12); } catch (e) {}
FuzzerInjectionPoint(46);
    v38 ?? v38;
FuzzerInjectionPoint(47);
    let v40;
FuzzerInjectionPoint(48);
    try { v40 = v36.valueOf(); } catch (e) {}
FuzzerInjectionPoint(49);
    v40 >> v40;
FuzzerInjectionPoint(50);
    const v43 = v34["p"]("p");
FuzzerInjectionPoint(51);
    try { v43.type(v43, v12); } catch (e) {}
FuzzerInjectionPoint(52);
    let v45;
FuzzerInjectionPoint(53);
    try { v45 = v43.valueOf(v16, v14, v11, v35); } catch (e) {}
FuzzerInjectionPoint(54);
    v45 >>> v45;
FuzzerInjectionPoint(55);
    const v47 = v45 > v45;
FuzzerInjectionPoint(56);
    try { v47.valueOf(); } catch (e) {}
FuzzerInjectionPoint(57);
    return f15;
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
const v49 = f15();
FuzzerInjectionPoint(60);
v49();
FuzzerInjectionPoint(61);
const v51 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(62);
function f52(a53, a54) {
FuzzerInjectionPoint(63);
    %OptimizeFunctionOnNextCall(v49);
FuzzerInjectionPoint(64);
    v49();
FuzzerInjectionPoint(65);
    return a53;
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
v51.toString = f52;
FuzzerInjectionPoint(68);
class C56 extends Set {

    [v51] = v51;

}