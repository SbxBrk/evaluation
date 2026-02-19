
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
class C2 extends C1 {

}
FuzzerInjectionPoint(5);
const v3 = new C2();
FuzzerInjectionPoint(6);
class C4 {

}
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
    const v17 = {

        p(a12, a13) {
FuzzerInjectionPoint(17);
            try { this.propertyIsEnumerable(v3); } catch (e) {}
FuzzerInjectionPoint(18);
            return [536870912,4];
FuzzerInjectionPoint(19);
            return [0];
FuzzerInjectionPoint(20);
        },

    };
FuzzerInjectionPoint(22);
    let v18;
FuzzerInjectionPoint(23);
    try { v18 = v17.propertyIsEnumerable(C4); } catch (e) {}
FuzzerInjectionPoint(24);
    v18 && v18;
FuzzerInjectionPoint(25);
    let v20;
FuzzerInjectionPoint(26);
    try { v20 = v17.p(f7); } catch (e) {}
FuzzerInjectionPoint(27);
    v20[1] = v20;
FuzzerInjectionPoint(28);
    const v21 = v20?.constructor;
FuzzerInjectionPoint(29);
    let v22;
FuzzerInjectionPoint(30);
    try { v22 = v21(); } catch (e) {}
FuzzerInjectionPoint(31);
    try { v22.copyWithin(v20, C1); } catch (e) {}
FuzzerInjectionPoint(32);
    class C24 {

    }
FuzzerInjectionPoint(34);
    const v25 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(40);
    const v26 = v25.constructor;
FuzzerInjectionPoint(41);
    try { v26(); } catch (e) {}
FuzzerInjectionPoint(42);
    const v28 = v20.valueOf();
FuzzerInjectionPoint(43);
    const v30 = v17["p"]("p", "p");
FuzzerInjectionPoint(44);
    try { v30.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(45);
    const v32 = v30.valueOf(v10, v6, Set, v18, C4);
FuzzerInjectionPoint(46);
    try { v32.find(v28); } catch (e) {}
FuzzerInjectionPoint(47);
    v30[1];
FuzzerInjectionPoint(48);
    const v36 = {

        get f() {
FuzzerInjectionPoint(50);
        },

    };
FuzzerInjectionPoint(52);
    return f7;
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
const v37 = f7();
FuzzerInjectionPoint(55);
f7();
FuzzerInjectionPoint(56);
const v39 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(57);
function f40(a41, a42) {
FuzzerInjectionPoint(58);
    %OptimizeFunctionOnNextCall(v37);
FuzzerInjectionPoint(59);
    v37();
FuzzerInjectionPoint(60);
    return a41;
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
v39.toString = f40;
FuzzerInjectionPoint(63);
class C44 extends Set {

    [v39] = v39;

}