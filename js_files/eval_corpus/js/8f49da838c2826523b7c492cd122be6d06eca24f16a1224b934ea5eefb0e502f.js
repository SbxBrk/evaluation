
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array();
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = a6?.values;
FuzzerInjectionPoint(4);
    try { v7(); } catch (e) {}
FuzzerInjectionPoint(5);
    try { v1(); } catch (e) {}
FuzzerInjectionPoint(6);
    class C10 {

    }
FuzzerInjectionPoint(8);
    const v12 = Math.log10(Math);
FuzzerInjectionPoint(9);
    const v13 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(10);
    const v15 = [-1000000.0];
FuzzerInjectionPoint(11);
    function f16() {
FuzzerInjectionPoint(12);
        function f17() {
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        function f18() {
FuzzerInjectionPoint(15);
            return f17;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        const v19 = {

            apply: f17,

            call: f18,

            defineProperty: f17,

            deleteProperty: f16,

            get: f16,

            getOwnPropertyDescriptor: f17,

        };
FuzzerInjectionPoint(25);
        const v21 = {

            get e() {
FuzzerInjectionPoint(27);
            },

        };
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    f16();
FuzzerInjectionPoint(31);
    const v23 = f16();
FuzzerInjectionPoint(32);
    const v24 = f16();
FuzzerInjectionPoint(33);
    new Uint16Array();
FuzzerInjectionPoint(34);
    let v32;
FuzzerInjectionPoint(35);
    try {
FuzzerInjectionPoint(36);
    const t0 = 1000;
FuzzerInjectionPoint(37);
    v32 = t0();
FuzzerInjectionPoint(38);
    } catch (e) {}
FuzzerInjectionPoint(39);
    try { v32(v32, v24); } catch (e) {}
FuzzerInjectionPoint(40);
    function F34(a36, a37) {
FuzzerInjectionPoint(41);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(42);
        this.d = v23;
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    const v38 = new F34(-9223372036854775807);
FuzzerInjectionPoint(45);
    const v39 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(51);
    v39.exports;
FuzzerInjectionPoint(52);
    new F34(256, v38);
FuzzerInjectionPoint(53);
    new F34(-2147483648, v23);
FuzzerInjectionPoint(54);
    new Uint16Array();
FuzzerInjectionPoint(55);
    [-1000000.0,-4.0,0.8001481853982213,NaN,-1.2588228100373335,NaN,4.790138581879706,0.37294717680582157,-4.0];
FuzzerInjectionPoint(56);
    v32 | "23967842";
FuzzerInjectionPoint(57);
    class C47 {

    }
FuzzerInjectionPoint(59);
    class C49 {

    }
FuzzerInjectionPoint(61);
    try { C49.apply(C49, -716259.5937717059); } catch (e) {}
FuzzerInjectionPoint(62);
    const v51 = [-2.220446049250313e-16,3.370178617236892,351.5120790226979];
FuzzerInjectionPoint(63);
    const v53 = [v51,v51,v51,[-Infinity,8.72776997471745e+307,3.0],v51];
FuzzerInjectionPoint(64);
    new Int8Array();
FuzzerInjectionPoint(65);
    new Int8Array(257);
FuzzerInjectionPoint(66);
    const v61 = new Uint32Array(16);
FuzzerInjectionPoint(67);
    v61[2418] &&= 65535;
FuzzerInjectionPoint(68);
    class C62 {

        [v53] = 129;

    }
FuzzerInjectionPoint(71);
    try { v15.join(); } catch (e) {}
FuzzerInjectionPoint(72);
    function f64(a65, a66, a67) {
FuzzerInjectionPoint(73);
    }
FuzzerInjectionPoint(74);
    const v68 = f64(f64, C10, v12);
FuzzerInjectionPoint(75);
    v68 ?? v68;
FuzzerInjectionPoint(76);
    f64(v13, v15, -4);
FuzzerInjectionPoint(77);
}
FuzzerInjectionPoint(78);
f3(Float32Array, Uint8Array, v1);
FuzzerInjectionPoint(79);
f3(Float32Array, v1, f3);
FuzzerInjectionPoint(80);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(81);
f3();