
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [268435440,536870912,-65536,928969393,10000,-10];
FuzzerInjectionPoint(2);
const v1 = [-5,38932,-2147483648,-227940726,-65535,5];
FuzzerInjectionPoint(3);
const v2 = [4096,-48224,44190090,128,1333703693,536870889,1133771211,-1919448945,604339833,-1130362778];
FuzzerInjectionPoint(4);
function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    this.h = a11;
FuzzerInjectionPoint(7);
    this.f = a11;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v12 = new F6("then", v0, "then", v2);
FuzzerInjectionPoint(10);
const v13 = new F6("Kmu", v1, "then", v2);
FuzzerInjectionPoint(11);
const v14 = new F6("then", v1, "536870887", v2);
FuzzerInjectionPoint(12);
function f18(a19, a20, a21) {
FuzzerInjectionPoint(13);
    const v37 = {

        [a20](a23, a24, a25) {
FuzzerInjectionPoint(15);
            super["536870887"] = this;
FuzzerInjectionPoint(16);
            v0.__proto__?.[1073741825];
FuzzerInjectionPoint(17);
            try {
FuzzerInjectionPoint(18);
                ("p").codePointAt(1073741824);
FuzzerInjectionPoint(19);
            } catch(e30) {
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            return a25;
FuzzerInjectionPoint(22);
        },

        __proto__: v0,

        6: a20,

        get b() {
FuzzerInjectionPoint(26);
            this << a21;
FuzzerInjectionPoint(27);
            const v34 = Symbol.toPrimitive;
FuzzerInjectionPoint(28);
            a19[v34] = v34;
FuzzerInjectionPoint(29);
            let v35 = new WebAssembly.Memory({ initial: 1, maximum: 44146, address: 'i32' });
FuzzerInjectionPoint(30);
            v35.f = v2;
FuzzerInjectionPoint(31);
            v12[8];
FuzzerInjectionPoint(32);
            return "then";
FuzzerInjectionPoint(33);
        },

    };
FuzzerInjectionPoint(35);
    return v37;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f18(v13, v12, v1);
FuzzerInjectionPoint(38);
const v39 = f18(v12, v12, v0);
FuzzerInjectionPoint(39);
f18(v13, v14, v0);
FuzzerInjectionPoint(40);
function f43() {
FuzzerInjectionPoint(41);
    const v50 = {

        [2033882362]: "n",

        b: "undefined",

        ..."n",

        __proto__: "n",

        h: "undefined",

        next() {
FuzzerInjectionPoint(48);
            2033882362 == 0;
FuzzerInjectionPoint(49);
        },

    };
FuzzerInjectionPoint(51);
    return v50;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
f43.g = f43;
FuzzerInjectionPoint(54);
f43();
FuzzerInjectionPoint(55);
f43[2033882362];
FuzzerInjectionPoint(56);
function F54(a56) {
FuzzerInjectionPoint(57);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(58);
    try { new this(); } catch (e) {}
FuzzerInjectionPoint(59);
    this.a = f43;
FuzzerInjectionPoint(60);
    this.c = a56;
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
class C58 {

}
FuzzerInjectionPoint(64);
with (/\11/msgiy) {
FuzzerInjectionPoint(65);
    for (let v60 = 0; v60 < 5; v60++) {
FuzzerInjectionPoint(66);
        const v62 = [-3.0,-773.4788832526453,-734.2912103010619,-606.9553478437184,-5.0,Infinity,-1e-15,-339.9225471978515];
FuzzerInjectionPoint(67);
        const v63 = [-1000000000000.0,-1000000.0,-1.4219258117165311e+308];
FuzzerInjectionPoint(68);
        const v64 = [1.1634808424622476e+308,-3.0];
FuzzerInjectionPoint(69);
        function f65(a66) {
FuzzerInjectionPoint(70);
            a66[2] = a66;
FuzzerInjectionPoint(71);
            function f67(a68, a69) {
FuzzerInjectionPoint(72);
                return 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(73);
            }
FuzzerInjectionPoint(74);
            new BigUint64Array(10);
FuzzerInjectionPoint(75);
            new Int32Array(2);
FuzzerInjectionPoint(76);
            new Uint8Array(1);
FuzzerInjectionPoint(77);
            a66[Symbol.toPrimitive] = f67;
FuzzerInjectionPoint(78);
            const v87 = {

                toString(a84) {
FuzzerInjectionPoint(80);
                    a84.toString(v62);
FuzzerInjectionPoint(81);
                    for (const v86 of v64) {
FuzzerInjectionPoint(82);
                        a84 *= v63;
FuzzerInjectionPoint(83);
                    }
FuzzerInjectionPoint(84);
                    return Symbol;
FuzzerInjectionPoint(85);
                },

            };
FuzzerInjectionPoint(87);
            return v87;
FuzzerInjectionPoint(88);
        }
FuzzerInjectionPoint(89);
        const v88 = f65(v63);
FuzzerInjectionPoint(90);
        f65(v62);
FuzzerInjectionPoint(91);
        class C90 {

            constructor(a92, a93, a94, a95) {
FuzzerInjectionPoint(93);
                v88.toString(v88);
FuzzerInjectionPoint(94);
            }

        }
FuzzerInjectionPoint(96);
        try { new C90(); } catch (e) {}
FuzzerInjectionPoint(97);
        try { C58["m"](); } catch (e) {}
FuzzerInjectionPoint(98);
        continue;
FuzzerInjectionPoint(99);
    }
FuzzerInjectionPoint(100);
}
FuzzerInjectionPoint(101);
new F54(f43);
FuzzerInjectionPoint(102);
let v100 = "prototype";
FuzzerInjectionPoint(103);
[725580.2532631792,1000.0];
FuzzerInjectionPoint(104);
const v102 = [1.0];
FuzzerInjectionPoint(105);
let v103;
FuzzerInjectionPoint(106);
try { v103 = v102.slice(); } catch (e) {}
FuzzerInjectionPoint(107);
/abc+?CG/vgiy;
FuzzerInjectionPoint(108);
function f106() {
FuzzerInjectionPoint(109);
    const v107 = [536870912,4];
FuzzerInjectionPoint(110);
    for (let [i111, i112] = (() => {
FuzzerInjectionPoint(111);
            0 & 0;
FuzzerInjectionPoint(112);
            return [0, 10];
FuzzerInjectionPoint(113);
        })();

        (() => {
FuzzerInjectionPoint(115);
            i112 == i112;
FuzzerInjectionPoint(116);
            function f114() {
FuzzerInjectionPoint(117);
                function f115() {
FuzzerInjectionPoint(118);
                    return f43;
FuzzerInjectionPoint(119);
                }
FuzzerInjectionPoint(120);
                function f117() {
FuzzerInjectionPoint(121);
                    const v120 = Math ** 23588;
FuzzerInjectionPoint(122);
                    v120 * v120;
FuzzerInjectionPoint(123);
                    return 6;
FuzzerInjectionPoint(124);
                }
FuzzerInjectionPoint(125);
                f117();
FuzzerInjectionPoint(126);
                f117();
FuzzerInjectionPoint(127);
                %OptimizeMaglevOnNextCall(f117);
FuzzerInjectionPoint(128);
                f117();
FuzzerInjectionPoint(129);
                undefined = f115;
FuzzerInjectionPoint(130);
                return f106;
FuzzerInjectionPoint(131);
            }
FuzzerInjectionPoint(132);
            f114();
FuzzerInjectionPoint(133);
            return i111;
FuzzerInjectionPoint(134);
        })();

        ) {
FuzzerInjectionPoint(136);
    }
FuzzerInjectionPoint(137);
    v107[7];
FuzzerInjectionPoint(138);
}
FuzzerInjectionPoint(139);
gc();
FuzzerInjectionPoint(140);
v100++;
FuzzerInjectionPoint(141);
f106();
FuzzerInjectionPoint(142);
let {"b":v138,"c":v139,"g":v140,...v141} = v39;
FuzzerInjectionPoint(143);
f106();
FuzzerInjectionPoint(144);
f106() ?? v103;
FuzzerInjectionPoint(145);
%OptimizeMaglevOnNextCall(f106);
FuzzerInjectionPoint(146);
f106();