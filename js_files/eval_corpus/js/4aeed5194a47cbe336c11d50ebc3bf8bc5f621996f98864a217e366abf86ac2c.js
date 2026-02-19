
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4;
FuzzerInjectionPoint(3);
    try { v4 = a3(); } catch (e) {}
FuzzerInjectionPoint(4);
    class C5 {

    }
FuzzerInjectionPoint(6);
    let v7 = Math.ceil(v4);
FuzzerInjectionPoint(7);
    v7++;
FuzzerInjectionPoint(8);
    const v9 = Math.log10(Math);
FuzzerInjectionPoint(9);
    const v10 = [-1000000.0];
FuzzerInjectionPoint(10);
    function f11() {
FuzzerInjectionPoint(11);
        return f0;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v12 = f11();
FuzzerInjectionPoint(14);
    const v13 = v12 ?? v12;
FuzzerInjectionPoint(15);
    v13 ?? v13;
FuzzerInjectionPoint(16);
    const v15 = f11();
FuzzerInjectionPoint(17);
    let v19;
FuzzerInjectionPoint(18);
    try {
FuzzerInjectionPoint(19);
    const t0 = 1000;
FuzzerInjectionPoint(20);
    v19 = t0(1000, f0, v13, 256);
FuzzerInjectionPoint(21);
    } catch (e) {}
FuzzerInjectionPoint(22);
    let v20;
FuzzerInjectionPoint(23);
    try { v20 = v19(v19, v15); } catch (e) {}
FuzzerInjectionPoint(24);
    function F21(a23, a24) {
FuzzerInjectionPoint(25);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    const v25 = new F21(f0, v9);
FuzzerInjectionPoint(28);
    const v26 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(34);
    const v27 = v26.exports;
FuzzerInjectionPoint(35);
    v27.c = v27;
FuzzerInjectionPoint(36);
    const v28 = v26.exports;
FuzzerInjectionPoint(37);
    v28.h = v28;
FuzzerInjectionPoint(38);
    new F21(256, v25);
FuzzerInjectionPoint(39);
    class C30 {

    }
FuzzerInjectionPoint(41);
    let v31;
FuzzerInjectionPoint(42);
    try { v31 = C30.apply(f0, v26, 256, a3, v25); } catch (e) {}
FuzzerInjectionPoint(43);
    v31 ?? v31;
FuzzerInjectionPoint(44);
    const v33 = [-2.220446049250313e-16,3.370178617236892,351.5120790226979];
FuzzerInjectionPoint(45);
    const v34 = [-Infinity,8.72776997471745e+307,3.0];
FuzzerInjectionPoint(46);
    const v35 = v34.toLocaleString();
FuzzerInjectionPoint(47);
    v35[115] = v35;
FuzzerInjectionPoint(48);
    const v36 = [v33,v33,v33,v34];
FuzzerInjectionPoint(49);
    const v39 = new Int8Array(v20);
FuzzerInjectionPoint(50);
    v39.length;
FuzzerInjectionPoint(51);
    let v41 = 257;
FuzzerInjectionPoint(52);
    v41++;
FuzzerInjectionPoint(53);
    const v43 = new Uint32Array();
FuzzerInjectionPoint(54);
    v43[5];
FuzzerInjectionPoint(55);
    class C45 {

        [v36] = 129;

    }
FuzzerInjectionPoint(58);
    v10.join(v19);
FuzzerInjectionPoint(59);
    function f47(a48, a49, a50) {
FuzzerInjectionPoint(60);
        return a49;
FuzzerInjectionPoint(61);
    }
FuzzerInjectionPoint(62);
    f47(f47, C5, v9);
FuzzerInjectionPoint(63);
    return a1;
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
f0();
FuzzerInjectionPoint(66);
const v53 = f0();
FuzzerInjectionPoint(67);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(68);
f0(f0, v53, f0);