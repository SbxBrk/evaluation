
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array();
FuzzerInjectionPoint(2);
const v5 = new Int8Array();
FuzzerInjectionPoint(3);
new BigUint64Array(1, 154, 255, BigUint64Array);
FuzzerInjectionPoint(4);
Uint8Array === v2 ? Uint8Array : v2;
FuzzerInjectionPoint(5);
v2[Symbol];
FuzzerInjectionPoint(6);
const v15 = [-7.055236692561263e+307,1.0];
FuzzerInjectionPoint(7);
[7.762832180573344e+306,552.915465306012,-1.209164554073244e+308,-3.0,0.5252733697746041,1e-15,-821531.044045189,1.7976931348623157e+308];
FuzzerInjectionPoint(8);
const v17 = [-4.953862804525685e+307,-1.7976931348623157e+308,145.1947456358514,-1000000000.0,1000.0,-1000000000.0,2.220446049250313e-16,-335954.95458312705];
FuzzerInjectionPoint(9);
v17[5];
FuzzerInjectionPoint(10);
function f19(a20) {
FuzzerInjectionPoint(11);
    const v23 = {

        c: a20,

        d: f19,

        get b() {
FuzzerInjectionPoint(15);
            return this % this;
FuzzerInjectionPoint(16);
        },

        f: v15,

        b: a20,

    };
FuzzerInjectionPoint(20);
    const v24 = { h: v17, b: f19 };
FuzzerInjectionPoint(21);
    return v23;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v25 = `
FuzzerInjectionPoint(24);
    v5 >= 255;
FuzzerInjectionPoint(25);
    for (let v27 = 0; v27 < 32; v27++) {
FuzzerInjectionPoint(26);
        v17["p"] = v27;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
`;
FuzzerInjectionPoint(29);
eval(v25);
FuzzerInjectionPoint(30);
f19();
FuzzerInjectionPoint(31);
f19.d;
FuzzerInjectionPoint(32);
try { v17.d(); } catch (e) {}
FuzzerInjectionPoint(33);
function F34() {
FuzzerInjectionPoint(34);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(35);
    const v36 = this.constructor;
FuzzerInjectionPoint(36);
    try { new v36(); } catch (e) {}
FuzzerInjectionPoint(37);
    this.d = -1736912896;
FuzzerInjectionPoint(38);
    this.a = -1736912896;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
const v39 = new F34();
FuzzerInjectionPoint(41);
-0.0 | -0.0;
FuzzerInjectionPoint(42);
const v45 = [v39,F34,[-4294967296,-4294967296,eval],v39];
FuzzerInjectionPoint(43);
let v46 = 0;
FuzzerInjectionPoint(44);
do {
FuzzerInjectionPoint(45);
    v46++;
FuzzerInjectionPoint(46);
} while (v46 < 5)
FuzzerInjectionPoint(47);
[-1000000.0,-4.445135970805017e+307,-3.0,2.220446049250313e-16,-564228.1217728395,-804984.4462607456,-1.7976931348623157e+308,1000000000.0,5.0,-1.551106550229509e+308];
FuzzerInjectionPoint(48);
const v51 = [0.6825432248489851,1.2785831521310645e+308,1.0,-4.0,201496.1043818593,298.5015431533077];
FuzzerInjectionPoint(49);
[-1.1845310157711259e+308,0.9018396494185198,0.05111775490278436,1.0,1.0242617396353424e+308,-2.2250738585072014e-308,-876.8713786815117,-160.28470966908287];
FuzzerInjectionPoint(50);
class C54 {

    o(a56, a57) {
FuzzerInjectionPoint(52);
        const v58 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(58);
        return -0.0;
FuzzerInjectionPoint(59);
    }

}
FuzzerInjectionPoint(61);
const v59 = [1000.0,-1000.0];
FuzzerInjectionPoint(62);
v59[1] = v59;
FuzzerInjectionPoint(63);
Object.defineProperty(v59, "g", { writable: true, configurable: true, enumerable: true, value: v59 });
FuzzerInjectionPoint(64);
const t67 = "1073741823";
FuzzerInjectionPoint(65);
delete t67.length;
FuzzerInjectionPoint(66);
function f64() {
FuzzerInjectionPoint(67);
    const v68 = {

        3735770665: -663532.7850352083,

        set a(a67) {
FuzzerInjectionPoint(70);
        },

        [1]: 8,

    };
FuzzerInjectionPoint(73);
}
FuzzerInjectionPoint(74);
const v73 = {

    n(a70, a71, a72) {
FuzzerInjectionPoint(76);
        f64.__proto__ = v45;
FuzzerInjectionPoint(77);
        return 1;
FuzzerInjectionPoint(78);
    },

    ...v51,

};
FuzzerInjectionPoint(81);
v73[4];
FuzzerInjectionPoint(82);
Object.defineProperty(C54, "d", { writable: true, enumerable: true, value: 1 });
FuzzerInjectionPoint(83);
try { Math.tan(Math); } catch (e) {}
FuzzerInjectionPoint(84);
[C54];
FuzzerInjectionPoint(85);
const v82 = new Uint8ClampedArray();
FuzzerInjectionPoint(86);
const v84 = [1.1602520168717228e+308,NaN,0.19221390425722107,9.297933006027621e+307,-2.2250738585072014e-308,-Infinity,1.0,-1000000000.0,1000000.0,1.7976931348623157e+308];
FuzzerInjectionPoint(87);
const v85 = { h: v84 };
FuzzerInjectionPoint(88);
for (const v86 of v82) {
FuzzerInjectionPoint(89);
    if (C54) {
FuzzerInjectionPoint(90);
    }
FuzzerInjectionPoint(91);
    BigInt64Array % BigInt64Array;
FuzzerInjectionPoint(92);
}