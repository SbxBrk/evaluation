
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1513289116,-2112155862,5,1073741824,536870887,8,-59857637,4096];
FuzzerInjectionPoint(2);
const v1 = [4,1173984359,-65537,536870888,-37483,2147483647,2028191938];
FuzzerInjectionPoint(3);
const v2 = {};
FuzzerInjectionPoint(4);
v2.g = v2;
FuzzerInjectionPoint(5);
const v4 = new Proxy(v1, v2);
FuzzerInjectionPoint(6);
class C5 {

}
FuzzerInjectionPoint(8);
const v6 = C5.isPrototypeOf(v4);
FuzzerInjectionPoint(9);
const v8 = new Set();
FuzzerInjectionPoint(10);
function f9() {
FuzzerInjectionPoint(11);
    let [v10] = v8;
FuzzerInjectionPoint(12);
    const v20 = {

        p(a12, a13) {
FuzzerInjectionPoint(14);
            const v14 = a13?.g;
FuzzerInjectionPoint(15);
            try { new v14(); } catch (e) {}
FuzzerInjectionPoint(16);
            const v16 = a13[0];
FuzzerInjectionPoint(17);
            v16 ?? v16;
FuzzerInjectionPoint(18);
            try { v16.replace(C5, v0); } catch (e) {}
FuzzerInjectionPoint(19);
            let v19 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(20);
            return v19;
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    let v21;
FuzzerInjectionPoint(24);
    try { v21 = v20.p(v20, v2); } catch (e) {}
FuzzerInjectionPoint(25);
    let v22;
FuzzerInjectionPoint(26);
    try { v22 = v21.valueOf(); } catch (e) {}
FuzzerInjectionPoint(27);
    let v23;
FuzzerInjectionPoint(28);
    try { v23 = v20.p(v10, v22, v0, v6, C5); } catch (e) {}
FuzzerInjectionPoint(29);
    const t28 = [v21,v21];
FuzzerInjectionPoint(30);
    t28[128] = v20;
FuzzerInjectionPoint(31);
    const v26 = v20["p"]("p", "p");
FuzzerInjectionPoint(32);
    try { v26.valueOf(v2, v1, v23); } catch (e) {}
FuzzerInjectionPoint(33);
    const v28 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(39);
    return f9;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
const v29 = f9();
FuzzerInjectionPoint(42);
v29();
FuzzerInjectionPoint(43);
const v31 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(44);
function f32(a33, a34) {
FuzzerInjectionPoint(45);
    %OptimizeFunctionOnNextCall(v29);
FuzzerInjectionPoint(46);
    v29();
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
v31.toString = f32;
FuzzerInjectionPoint(49);
class C36 extends Set {

    [v31] = v31;

}