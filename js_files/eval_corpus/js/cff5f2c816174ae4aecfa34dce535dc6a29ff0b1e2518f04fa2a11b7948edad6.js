
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 2 ^ 2;
FuzzerInjectionPoint(2);
v2 % v2;
FuzzerInjectionPoint(3);
BigInt64Array.length = BigInt64Array;
FuzzerInjectionPoint(4);
const v5 = new BigInt64Array(2);
FuzzerInjectionPoint(5);
new BigInt64Array(6);
FuzzerInjectionPoint(6);
const v10 = new Uint16Array(0);
FuzzerInjectionPoint(7);
const v11 = v10.set;
FuzzerInjectionPoint(8);
try { v11(v10); } catch (e) {}
FuzzerInjectionPoint(9);
let v13;
FuzzerInjectionPoint(10);
try { v13 = v10.map(6); } catch (e) {}
FuzzerInjectionPoint(11);
v13 ?? v13;
FuzzerInjectionPoint(12);
function f15() {
FuzzerInjectionPoint(13);
    const v18 = {

        set b(a17) {
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return v18;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f15.prototype = f15;
FuzzerInjectionPoint(20);
const v19 = f15();
FuzzerInjectionPoint(21);
const v20 = f15();
FuzzerInjectionPoint(22);
const v21 = f15();
FuzzerInjectionPoint(23);
const v22 = /W5(a)\1/mugiy;
FuzzerInjectionPoint(24);
v22.dotAll = v22;
FuzzerInjectionPoint(25);
const v23 = /a.N(?:ab|cde)abc|def|ghi+/musy;
FuzzerInjectionPoint(26);
const v24 = /([^123]*)/vsgy;
FuzzerInjectionPoint(27);
const v26 = new Map();
FuzzerInjectionPoint(28);
try { v26.values(); } catch (e) {}
FuzzerInjectionPoint(29);
const v28 = [v19,Map];
FuzzerInjectionPoint(30);
try { v28.some(v28); } catch (e) {}
FuzzerInjectionPoint(31);
[v28,v26,v20,f15];
FuzzerInjectionPoint(32);
[v23,v23,v21];
FuzzerInjectionPoint(33);
class C32 {

    valueOf(a34, a35, a36) {
FuzzerInjectionPoint(35);
        v19.a = Map;
FuzzerInjectionPoint(36);
        Object.defineProperty(a34, 9, { get: f15, set: f15 });
FuzzerInjectionPoint(37);
    }

    static #o(a38, a39, a40) {
FuzzerInjectionPoint(39);
        super.isFrozen(Map);
FuzzerInjectionPoint(40);
        return v24;
FuzzerInjectionPoint(41);
    }

}
FuzzerInjectionPoint(43);
const v42 = new C32();
FuzzerInjectionPoint(44);
const v43 = v42.toLocaleString;
FuzzerInjectionPoint(45);
try { v43(); } catch (e) {}
FuzzerInjectionPoint(46);
const v45 = new C32();
FuzzerInjectionPoint(47);
let v46;
FuzzerInjectionPoint(48);
try { v46 = v45.constructor(); } catch (e) {}
FuzzerInjectionPoint(49);
new C32();
FuzzerInjectionPoint(50);
const v51 = ("003")?.split;
FuzzerInjectionPoint(51);
try { v51.call(1000000.0); } catch (e) {}
FuzzerInjectionPoint(52);
let v53;
FuzzerInjectionPoint(53);
try { v53 = v51(v5, "003"); } catch (e) {}
FuzzerInjectionPoint(54);
v53 ?? v53;
FuzzerInjectionPoint(55);
let v55 = /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;
FuzzerInjectionPoint(56);
const v56 = /iO(?<=)(?: foo )+/dgiy;
FuzzerInjectionPoint(57);
v56.unicode;
FuzzerInjectionPoint(58);
v56.sticky;
FuzzerInjectionPoint(59);
v55 &= v55;
FuzzerInjectionPoint(60);
-128 | -128;
FuzzerInjectionPoint(61);
Math.exp("003");
FuzzerInjectionPoint(62);
try { Map(); } catch (e) {}
FuzzerInjectionPoint(63);
-2681;
FuzzerInjectionPoint(64);
function f66() {
FuzzerInjectionPoint(65);
}
FuzzerInjectionPoint(66);
const v67 = [f66,f66,f66];
FuzzerInjectionPoint(67);
try { v67.reduce(v20); } catch (e) {}
FuzzerInjectionPoint(68);
const v69 = [f66,f66];
FuzzerInjectionPoint(69);
[v69,v69,v69,v69];
FuzzerInjectionPoint(70);
-1000000000000.0 + -1000000000000.0;
FuzzerInjectionPoint(71);
-0.16549409324277375;
FuzzerInjectionPoint(72);
const v75 = [f66];
FuzzerInjectionPoint(73);
const v77 = [f66,[v75,0.16549409324277375,0.16549409324277375,v75],v67];
FuzzerInjectionPoint(74);
try { v77.keys(); } catch (e) {}
FuzzerInjectionPoint(75);
-128n / -128n;
FuzzerInjectionPoint(76);
let v81 = 9;
FuzzerInjectionPoint(77);
v81++;
FuzzerInjectionPoint(78);
new Float64Array(v81);
FuzzerInjectionPoint(79);
128 - 128;
FuzzerInjectionPoint(80);
BigUint64Array.prototype;
FuzzerInjectionPoint(81);
const v89 = new BigUint64Array(128);
FuzzerInjectionPoint(82);
try { v89.lastIndexOf(v89); } catch (e) {}
FuzzerInjectionPoint(83);
let v91 = 459;
FuzzerInjectionPoint(84);
2147483649 - 2147483649;
FuzzerInjectionPoint(85);
6232 << 6232;
FuzzerInjectionPoint(86);
v81 <<= 6232;
FuzzerInjectionPoint(87);
try { BigUint64Array(v69, 6, v46); } catch (e) {}
FuzzerInjectionPoint(88);
const v97 = new BigUint64Array(v91);
FuzzerInjectionPoint(89);
try { Array.from(v97); } catch (e) {}
FuzzerInjectionPoint(90);
const v101 = Array(8);
FuzzerInjectionPoint(91);
try { Math.round(8); } catch (e) {}
FuzzerInjectionPoint(92);
let v103 = 9007199254740992;
FuzzerInjectionPoint(93);
!556.780688851456;
FuzzerInjectionPoint(94);
v91++;
FuzzerInjectionPoint(95);
Math.abs();
FuzzerInjectionPoint(96);
++v103;
FuzzerInjectionPoint(97);
try { v101.findIndex(v101); } catch (e) {}
FuzzerInjectionPoint(98);
try { ("Ea0").trimStart(); } catch (e) {}
FuzzerInjectionPoint(99);
const v115 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x06, 0x01,

    0x01, 0x06, 0xEC, 0xA3, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01,

    0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(105);
class C116 {

}
FuzzerInjectionPoint(107);
try { C116.bind(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(108);
C116.name = C116;
FuzzerInjectionPoint(109);
const v118 = C116.__proto__;
FuzzerInjectionPoint(110);
try { v118.valueOf(); } catch (e) {}
FuzzerInjectionPoint(111);
v118.d = v118;
FuzzerInjectionPoint(112);
v118();
FuzzerInjectionPoint(113);
new Map();
FuzzerInjectionPoint(114);
const t118 = "-9223372036854775807";
FuzzerInjectionPoint(115);
t118[v97] = v81;
FuzzerInjectionPoint(116);
try { C116.keyFor(8, v81, Array, v81); } catch (e) {}
FuzzerInjectionPoint(117);
try { ("minor").replaceAll("multiline", "minor"); } catch (e) {}
FuzzerInjectionPoint(118);
"async" == "async";
FuzzerInjectionPoint(119);
gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(120);
9007199254740992 / 9007199254740992;
FuzzerInjectionPoint(121);
-4294967295 ^ -4294967295;
FuzzerInjectionPoint(122);
const v134 = -4294967295 !== -4294967295;
FuzzerInjectionPoint(123);
!v134;
FuzzerInjectionPoint(124);
v134 || v134;
FuzzerInjectionPoint(125);
try { Array(C32); } catch (e) {}
FuzzerInjectionPoint(126);
try { Array.isArray(9007199254740992); } catch (e) {}
FuzzerInjectionPoint(127);
const v140 = Array(1);
FuzzerInjectionPoint(128);
let v141;
FuzzerInjectionPoint(129);
try { v141 = v140.at(v140); } catch (e) {}
FuzzerInjectionPoint(130);
v141 ?? v141;
FuzzerInjectionPoint(131);
[2,2,v140,"e"];
FuzzerInjectionPoint(132);
const v145 = ["e"];
FuzzerInjectionPoint(133);
let v146;
FuzzerInjectionPoint(134);
try { v146 = v145.filter(v140); } catch (e) {}
FuzzerInjectionPoint(135);
v146 ?? v146;
FuzzerInjectionPoint(136);
class C148 {

    #e;

    get c() {
FuzzerInjectionPoint(139);
    }

}