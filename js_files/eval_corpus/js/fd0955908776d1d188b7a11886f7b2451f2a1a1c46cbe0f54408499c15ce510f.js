
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-12,-1024,9223372036854775807,-536870912,356952485,128,304013315,-3];
FuzzerInjectionPoint(2);
const v1 = [334860249,16,131357597,20541,-5,-65535,257,-2147483647,-128];
FuzzerInjectionPoint(3);
[2,-4096,-39120,1715539502,-499813159,-858428507,1073741825,-12624,-2147483648];
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    const v14 = {

        d: a8,

        set e(a10) {
FuzzerInjectionPoint(8);
            const t0 = "boolean";
FuzzerInjectionPoint(9);
            t0[this] = "o";
FuzzerInjectionPoint(10);
            v0 | a7;
FuzzerInjectionPoint(11);
            let {"b":v12,"d":v13,} = this;
FuzzerInjectionPoint(12);
        },

        e: a8,

        c: v1,

        [-1]: "boolean",

        ...v1,

        b: "toString",

        g: "o",

        [a8]: v1,

    };
FuzzerInjectionPoint(21);
    return v14;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f6.length;
FuzzerInjectionPoint(24);
const v16 = f6(f6, v1);
FuzzerInjectionPoint(25);
const v18 = f6("boolean", f6)?.__lookupSetter__;
FuzzerInjectionPoint(26);
try { new v18("o"); } catch (e) {}
FuzzerInjectionPoint(27);
f6(v16, "o");
FuzzerInjectionPoint(28);
[-1000000000.0,-1.6082232007697725e+308,-1000000000.0,1000.0];
FuzzerInjectionPoint(29);
[0.40076854699289866,5.948826161223476e+307,-1e-15,2.0];
FuzzerInjectionPoint(30);
[-1000.0];
FuzzerInjectionPoint(31);
const v24 = [-1000000000.0,1.0,1e-15,1000000000000.0,-0.0,-81.27764816663489,-2.220446049250313e-16,-538337.8488971952];
FuzzerInjectionPoint(32);
const v25 = [-1000000000000.0];
FuzzerInjectionPoint(33);
const v26 = [0.6391853894844364,-1e-15,-2.220446049250313e-16,-1000000000000.0,-2.220446049250313e-16,3.0,-Infinity,0.8034773752977487,-5.0,222661.86602641921];
FuzzerInjectionPoint(34);
WeakMap.e = WeakMap;
FuzzerInjectionPoint(35);
[-0.0,-8.140776129981373e+307,-2.0,-2.3561614679408823e+307];
FuzzerInjectionPoint(36);
const v29 = [1.2415723397903414e+308];
FuzzerInjectionPoint(37);
[-1.7976931348623157e+308,1.7976931348623157e+308,561.252093406986,7.183065723833376,614204.0537707112,-5.288260361762525e+307,1.7976931348623157e+308];
FuzzerInjectionPoint(38);
let v32 = -1358322647;
FuzzerInjectionPoint(39);
946.0788051493657 | 946.0788051493657;
FuzzerInjectionPoint(40);
Math.atanh(v26);
FuzzerInjectionPoint(41);
Math.sqrt(v25);
FuzzerInjectionPoint(42);
const v37 = 946.0788051493657 << v29;
FuzzerInjectionPoint(43);
v32++;
FuzzerInjectionPoint(44);
v26 / v37;
FuzzerInjectionPoint(45);
new BigUint64Array(1000);
FuzzerInjectionPoint(46);
234 - 234;
FuzzerInjectionPoint(47);
new Float32Array(234);
FuzzerInjectionPoint(48);
let v47 = new WebAssembly.Tag({parameters: ["f32", "i64", "i64", "i32", "f32", "f32", "i64", "f64", "i32", "f64"]});
FuzzerInjectionPoint(49);
try { v47.type(); } catch (e) {}
FuzzerInjectionPoint(50);
!(delete WeakMap[v24]);
FuzzerInjectionPoint(51);
const v51 = /(?:a+)+a|b(?:a{5,1000000}){3,1000000}foo(?=bar)baz/mug;
FuzzerInjectionPoint(52);
const v53 = /(?=.)/vs?.constructor;
FuzzerInjectionPoint(53);
try { new v53(v51, v51); } catch (e) {}
FuzzerInjectionPoint(54);
/pxa(?!bbb|bb)c/mds;
FuzzerInjectionPoint(55);
const v56 = {};
FuzzerInjectionPoint(56);
const v58 = new Proxy(Float32Array, v56);
FuzzerInjectionPoint(57);
try { new v58(v47, v56, v37); } catch (e) {}
FuzzerInjectionPoint(58);
function f60() {
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
const v61 = [f60,f60,f60];
FuzzerInjectionPoint(61);
const v62 = [f60,f60];
FuzzerInjectionPoint(62);
const v63 = [v62,v62,v62,v62];
FuzzerInjectionPoint(63);
try { v63.lastIndexOf(Float32Array); } catch (e) {}
FuzzerInjectionPoint(64);
const v68 = [f60];
FuzzerInjectionPoint(65);
const v69 = [v68,0.16549409324277375,0.16549409324277375,v68];
FuzzerInjectionPoint(66);
try { v69.findLast(f6); } catch (e) {}
FuzzerInjectionPoint(67);
[f60,v69,v61];
FuzzerInjectionPoint(68);
let v73 = 9;
FuzzerInjectionPoint(69);
const v75 = new Float64Array(v73);
FuzzerInjectionPoint(70);
-128;
FuzzerInjectionPoint(71);
const v79 = new BigUint64Array(128);
FuzzerInjectionPoint(72);
let v80 = 459;
FuzzerInjectionPoint(73);
2147483649 >>> 2147483649;
FuzzerInjectionPoint(74);
-30810 << -30810;
FuzzerInjectionPoint(75);
let v85 = 6232;
FuzzerInjectionPoint(76);
v85++;
FuzzerInjectionPoint(77);
v73 <<= v85;
FuzzerInjectionPoint(78);
BigUint64Array.BYTES_PER_ELEMENT = BigUint64Array;
FuzzerInjectionPoint(79);
const v88 = new BigUint64Array(v80);
FuzzerInjectionPoint(80);
let v90;
FuzzerInjectionPoint(81);
try { v90 = Array.from(v88); } catch (e) {}
FuzzerInjectionPoint(82);
try { v90.flat(); } catch (e) {}
FuzzerInjectionPoint(83);
const v93 = new Array(8);
FuzzerInjectionPoint(84);
let v95 = 9007199254740992;
FuzzerInjectionPoint(85);
!556.780688851456;
FuzzerInjectionPoint(86);
const v98 = v80++;
FuzzerInjectionPoint(87);
~v98;
FuzzerInjectionPoint(88);
const v100 = Math.abs(v98);
FuzzerInjectionPoint(89);
v100 ^ v100;
FuzzerInjectionPoint(90);
const v102 = ++v95;
FuzzerInjectionPoint(91);
v102 - v102;
FuzzerInjectionPoint(92);
try { v93.findIndex(v93); } catch (e) {}
FuzzerInjectionPoint(93);
try { ("-9223372036854775807").toUpperCase(); } catch (e) {}
FuzzerInjectionPoint(94);
const v110 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x06, 0x01,

    0x01, 0x06, 0xEC, 0xA3, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01,

    0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(100);
class C111 {

}
FuzzerInjectionPoint(102);
const v112 = C111?.call;
FuzzerInjectionPoint(103);
try { new v112(C111); } catch (e) {}
FuzzerInjectionPoint(104);
C111.name = C111;
FuzzerInjectionPoint(105);
const v114 = C111.__proto__;
FuzzerInjectionPoint(106);
v114.d = v114;
FuzzerInjectionPoint(107);
const v115 = v114();
FuzzerInjectionPoint(108);
v115 ?? v115;
FuzzerInjectionPoint(109);
const v118 = new Map();
FuzzerInjectionPoint(110);
try { v118.set(v79, v75); } catch (e) {}
FuzzerInjectionPoint(111);
const t115 = "-9223372036854775807";
FuzzerInjectionPoint(112);
t115[v88] = v73;
FuzzerInjectionPoint(113);
try { C111.keyFor(8, v73, Array, v73); } catch (e) {}
FuzzerInjectionPoint(114);
try { ("async").repeat(v88); } catch (e) {}
FuzzerInjectionPoint(115);
const v126 = gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(116);
try { v126.then(v79, v79); } catch (e) {}
FuzzerInjectionPoint(117);
let v129 = -13484.481518835528;
FuzzerInjectionPoint(118);
v32++;
FuzzerInjectionPoint(119);
v32 << v129;
FuzzerInjectionPoint(120);
let v132 = v32 & -14804;
FuzzerInjectionPoint(121);
v132++;
FuzzerInjectionPoint(122);
v129++;
FuzzerInjectionPoint(123);
[Uint16Array,1000];