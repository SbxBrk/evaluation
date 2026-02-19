
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-1000000000000.0,-4.0,-858167.1194168023,753.1579654362113];
FuzzerInjectionPoint(2);
[1.7976931348623157e+308,469502.5817217247,1.7976931348623157e+308,0.6303635153127458,171055.91642785212];
FuzzerInjectionPoint(3);
[1.0,-3.0,820.235111370805,1.4563586013832227e+308,-9.989672118958426,-1000000000000.0,-829.4933864053835,757.4854513501455];
FuzzerInjectionPoint(4);
const v10 = [];
FuzzerInjectionPoint(5);
let v12 = Infinity;
FuzzerInjectionPoint(6);
function f14(a15) {
FuzzerInjectionPoint(7);
    a15++;
FuzzerInjectionPoint(8);
    const v25 = {

        valueOf(a18) {
FuzzerInjectionPoint(10);
            %VerifyType(v10);
FuzzerInjectionPoint(11);
            let v19;
FuzzerInjectionPoint(12);
            try { v19 = a18(); } catch (e) {}
FuzzerInjectionPoint(13);
            v10[this] = a15;
FuzzerInjectionPoint(14);
            v19?.[8];
FuzzerInjectionPoint(15);
            return -353980.3709317227;
FuzzerInjectionPoint(16);
        },

        get a() {
FuzzerInjectionPoint(18);
            const v22 = [a15];
FuzzerInjectionPoint(19);
            return [[],v22];
FuzzerInjectionPoint(20);
        },

        ...v10,

        4147777986: a15,

    };
FuzzerInjectionPoint(24);
    return v25;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v26 = f14(-520.4720784109506);
FuzzerInjectionPoint(27);
const v27 = f14();
FuzzerInjectionPoint(28);
v27[4147777986] = v27;
FuzzerInjectionPoint(29);
const v28 = f14();
FuzzerInjectionPoint(30);
function f29() {
FuzzerInjectionPoint(31);
    return v12;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
try { f29(); } catch (e) {}
FuzzerInjectionPoint(34);
class C31 {

    valueOf(a33, a34) {
FuzzerInjectionPoint(36);
        [this,this,a33];
FuzzerInjectionPoint(37);
        const v36 = [];
FuzzerInjectionPoint(38);
        [];
FuzzerInjectionPoint(39);
        -(4 / 4);
FuzzerInjectionPoint(40);
        v12--;
FuzzerInjectionPoint(41);
        return v36;
FuzzerInjectionPoint(42);
    }

    g;

    static [v28] = v26;

    c;

}
FuzzerInjectionPoint(47);
C31.d = C31;
FuzzerInjectionPoint(48);
new C31();
FuzzerInjectionPoint(49);
new C31();
FuzzerInjectionPoint(50);
const v46 = new C31();
FuzzerInjectionPoint(51);
const v47 = v46?.constructor;
FuzzerInjectionPoint(52);
try { new v47(); } catch (e) {}
FuzzerInjectionPoint(53);
try {
FuzzerInjectionPoint(54);
    f29();
FuzzerInjectionPoint(55);
} catch(e50) {
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
gc();
FuzzerInjectionPoint(58);
[-9223372036854775808,19011];
FuzzerInjectionPoint(59);
const v54 = [-1,-9223372036854775808,-64993];
FuzzerInjectionPoint(60);
try { v54.toReversed(); } catch (e) {}
FuzzerInjectionPoint(61);
[22786,47082,628668877,-4096,-1626751508,8,65536,64,1];
FuzzerInjectionPoint(62);
const v59 = new BigInt64Array(128);
FuzzerInjectionPoint(63);
v59 & v59;
FuzzerInjectionPoint(64);
new Uint8ClampedArray();
FuzzerInjectionPoint(65);
new BigUint64Array();
FuzzerInjectionPoint(66);
new Uint8ClampedArray(124);
FuzzerInjectionPoint(67);
[-1000000000.0,1.0,1e-15,1000000000000.0,-0.0,-81.27764816663489,-2.220446049250313e-16,-538337.8488971952];
FuzzerInjectionPoint(68);
const v70 = [-1000000000000.0];
FuzzerInjectionPoint(69);
const v71 = [0.6391853894844364,-1e-15,-2.220446049250313e-16,-1000000000000.0,-2.220446049250313e-16,3.0,-Infinity,0.8034773752977487,-5.0,222661.86602641921];
FuzzerInjectionPoint(70);
new WeakMap();
FuzzerInjectionPoint(71);
[-0.0,-8.140776129981373e+307,-2.0,-2.3561614679408823e+307];
FuzzerInjectionPoint(72);
const v75 = [1.2415723397903414e+308];
FuzzerInjectionPoint(73);
[-1.7976931348623157e+308,1.7976931348623157e+308,561.252093406986,7.183065723833376,614204.0537707112,-5.288260361762525e+307,1.7976931348623157e+308];
FuzzerInjectionPoint(74);
Math.atanh();
FuzzerInjectionPoint(75);
Math.sqrt(v70);
FuzzerInjectionPoint(76);
const v83 = 946.0788051493657 << v75;
FuzzerInjectionPoint(77);
Math.trunc(-1358322647);
FuzzerInjectionPoint(78);
v71 / v83;
FuzzerInjectionPoint(79);
let v90 = new WebAssembly.Tag({parameters: ["f32", "i64", "i64", "i32", "f32", "f32", "i64", "f64", "i32", "f64"]});
FuzzerInjectionPoint(80);
const v91 = {};
FuzzerInjectionPoint(81);
const v94 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(87);
v94 << Uint16Array;