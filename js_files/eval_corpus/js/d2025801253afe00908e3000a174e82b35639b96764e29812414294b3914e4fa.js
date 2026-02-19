
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 5;
FuzzerInjectionPoint(2);
const v2 = new BigUint64Array(v0);
FuzzerInjectionPoint(3);
const v5 = new Uint8Array(512);
FuzzerInjectionPoint(4);
v0 = 8;
FuzzerInjectionPoint(5);
for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(6);
    v5["p" + v7] = v7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new Float64Array(8);
FuzzerInjectionPoint(9);
let v14 = 0;
FuzzerInjectionPoint(10);
for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(11);
    const v17 = Uint8Array && 536870887;
FuzzerInjectionPoint(12);
    Math.min(Uint8Array);
FuzzerInjectionPoint(13);
    Math.log2(Uint8Array);
FuzzerInjectionPoint(14);
    -536870887;
FuzzerInjectionPoint(15);
    +v17;
FuzzerInjectionPoint(16);
    ~v17;
FuzzerInjectionPoint(17);
    v14++;
FuzzerInjectionPoint(18);
    v14 < 0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
function f29(a30, a31) {
FuzzerInjectionPoint(21);
    function f33(a34, a35) {
FuzzerInjectionPoint(22);
        const v195 = {

            ...a35,

            get c() {
FuzzerInjectionPoint(25);
                function f37(a38, a39) {
FuzzerInjectionPoint(26);
                    a39(f33);
FuzzerInjectionPoint(27);
                    const v42 = Symbol.toPrimitive;
FuzzerInjectionPoint(28);
                    const v45 = {

                        [v42]() {
FuzzerInjectionPoint(30);
                            Object.defineProperty(a35, this, { configurable: true, enumerable: true, set: f29 });
FuzzerInjectionPoint(31);
                            [a34,f33] = v2;
FuzzerInjectionPoint(32);
                            super[this];
FuzzerInjectionPoint(33);
                            return 8;
FuzzerInjectionPoint(34);
                        },

                    };
FuzzerInjectionPoint(36);
                    const v48 = {

                        valueOf() {
FuzzerInjectionPoint(38);
                            f37(8, a34);
FuzzerInjectionPoint(39);
                            return "c";
FuzzerInjectionPoint(40);
                        },

                    };
FuzzerInjectionPoint(42);
                    return this;
FuzzerInjectionPoint(43);
                }
FuzzerInjectionPoint(44);
                const v49 = [NaN,-1.0,-1000000.0];
FuzzerInjectionPoint(45);
                const v50 = [0.14509077811990223,-0.0,-0.0,0.6185395795107281,1e-15];
FuzzerInjectionPoint(46);
                const v51 = [0.9625482281970191,-3.0];
FuzzerInjectionPoint(47);
                class C52 {

                    toString(a54) {
FuzzerInjectionPoint(49);
                        function* f55(a56) {
FuzzerInjectionPoint(50);
                            a56[a56] = v50;
FuzzerInjectionPoint(51);
                            yield* [v50,a56];
FuzzerInjectionPoint(52);
                            return v51;
FuzzerInjectionPoint(53);
                        }
FuzzerInjectionPoint(54);
                        f55(v50);
FuzzerInjectionPoint(55);
                        return v49;
FuzzerInjectionPoint(56);
                    }

                    static [v51] = v51;

                    2378386870 = v49;

                    e;

                    static #d;

                }
FuzzerInjectionPoint(62);
                const v59 = new C52();
FuzzerInjectionPoint(63);
                const v60 = v59?.hasOwnProperty;
FuzzerInjectionPoint(64);
                try { new v60(C52); } catch (e) {}
FuzzerInjectionPoint(65);
                const v62 = new C52();
FuzzerInjectionPoint(66);
                const v63 = new C52();
FuzzerInjectionPoint(67);
                ~-9007199254740990;
FuzzerInjectionPoint(68);
                [268435441];
FuzzerInjectionPoint(69);
                [[v63],v62,-536870912];
FuzzerInjectionPoint(70);
                let v74 = 0;
FuzzerInjectionPoint(71);
                v74++;
FuzzerInjectionPoint(72);
                new Int32Array(v74);
FuzzerInjectionPoint(73);
                function F79() {
FuzzerInjectionPoint(74);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(75);
                    this.propertyIsEnumerable(C52);
FuzzerInjectionPoint(76);
                    let v82 = 8;
FuzzerInjectionPoint(77);
                    v82--;
FuzzerInjectionPoint(78);
                    const v84 = [];
FuzzerInjectionPoint(79);
                    try { v84.findLast(v50); } catch (e) {}
FuzzerInjectionPoint(80);
                    const v86 = [-3.0,-6.218482968113619,0.938887202212197,-2.220446049250313e-16,1e-15,-1000000.0,-8.35733901240246,2.2250738585072014e-308,-3.0];
FuzzerInjectionPoint(81);
                    const v87 = [-Infinity,532.9570037247408,39.40085944333305,1e-15,-0.0,-1000.0,1e-15,-2.2250738585072014e-308,-459063.8853420996,3.0];
FuzzerInjectionPoint(82);
                    [-1000.0,-7.048116617507024e+306,-7.3001687924732845,0.9314247967618631,-1.59719906547014e+308,-2.220446049250313e-16,-3.0,-4.808213834350143];
FuzzerInjectionPoint(83);
                    class C89 {

                        [v86] = v87;

                    }
FuzzerInjectionPoint(86);
                    const t61 = C89.constructor;
FuzzerInjectionPoint(87);
                    t61(536870888);
FuzzerInjectionPoint(88);
                    const v92 = new C89();
FuzzerInjectionPoint(89);
                    const t64 = v92.constructor;
FuzzerInjectionPoint(90);
                    new t64();
FuzzerInjectionPoint(91);
                    const v95 = v92.constructor;
FuzzerInjectionPoint(92);
                    v95.name;
FuzzerInjectionPoint(93);
                    new v95();
FuzzerInjectionPoint(94);
                    const v98 = new C89();
FuzzerInjectionPoint(95);
                    const v99 = v98?.propertyIsEnumerable;
FuzzerInjectionPoint(96);
                    try { v99(v99); } catch (e) {}
FuzzerInjectionPoint(97);
                    let v101;
FuzzerInjectionPoint(98);
                    try { v101 = v99(v98); } catch (e) {}
FuzzerInjectionPoint(99);
                    v101 ?? v101;
FuzzerInjectionPoint(100);
                    const v103 = v101 ?? v101;
FuzzerInjectionPoint(101);
                    v103 ?? v103;
FuzzerInjectionPoint(102);
                    const v105 = new C89();
FuzzerInjectionPoint(103);
                    const v106 = v105.constructor;
FuzzerInjectionPoint(104);
                    new v106();
FuzzerInjectionPoint(105);
                    const v108 = v105.constructor;
FuzzerInjectionPoint(106);
                    const v109 = new v108();
FuzzerInjectionPoint(107);
                    const t82 = v109.constructor;
FuzzerInjectionPoint(108);
                    new t82();
FuzzerInjectionPoint(109);
                    let v113 = 4096;
FuzzerInjectionPoint(110);
                    v113++;
FuzzerInjectionPoint(111);
                    const t85 = 2;
FuzzerInjectionPoint(112);
                    t85[1] = 2;
FuzzerInjectionPoint(113);
                    const v122 = 6 - 6;
FuzzerInjectionPoint(114);
                    const v123 = v122 >> v122;
FuzzerInjectionPoint(115);
                    v123 >>> v123;
FuzzerInjectionPoint(116);
                    65535 ^ 65535;
FuzzerInjectionPoint(117);
                    65535 ^ 65535;
FuzzerInjectionPoint(118);
                    function f128() {
FuzzerInjectionPoint(119);
                        const t94 = "n";
FuzzerInjectionPoint(120);
                        t94[0] = "n";
FuzzerInjectionPoint(121);
                    }
FuzzerInjectionPoint(122);
                    const v131 = f128();
FuzzerInjectionPoint(123);
                    v131 ?? v131;
FuzzerInjectionPoint(124);
                    f128.d = f128;
FuzzerInjectionPoint(125);
                    const v133 = [f128,f128,f128,v106];
FuzzerInjectionPoint(126);
                    [v133,v131,f128];
FuzzerInjectionPoint(127);
                    0.6999560135022361 + 0.6999560135022361;
FuzzerInjectionPoint(128);
                    let v139 = -536870912 / (0.6999560135022361 >> 0.6999560135022361);
FuzzerInjectionPoint(129);
                    v139--;
FuzzerInjectionPoint(130);
                    function f141() {
FuzzerInjectionPoint(131);
                    }
FuzzerInjectionPoint(132);
                    function f142() {
FuzzerInjectionPoint(133);
                    }
FuzzerInjectionPoint(134);
                    const v143 = f142.constructor;
FuzzerInjectionPoint(135);
                    try { new v143(v98); } catch (e) {}
FuzzerInjectionPoint(136);
                    f142.arguments = f142;
FuzzerInjectionPoint(137);
                    const v145 = [f141];
FuzzerInjectionPoint(138);
                    class C146 extends v108 {

                    }
FuzzerInjectionPoint(140);
                    new C146();
FuzzerInjectionPoint(141);
                    let v148 = 256;
FuzzerInjectionPoint(142);
                    v148 & v148;
FuzzerInjectionPoint(143);
                    const v150 = v148--;
FuzzerInjectionPoint(144);
                    v150 === v150;
FuzzerInjectionPoint(145);
                    Int8Array.name.blink();
FuzzerInjectionPoint(146);
                    const v157 = new Uint32Array(3127);
FuzzerInjectionPoint(147);
                    let v160 = new BigInt64Array();
FuzzerInjectionPoint(148);
                    function f161() {
FuzzerInjectionPoint(149);
                        return v157;
FuzzerInjectionPoint(150);
                    }
FuzzerInjectionPoint(151);
                    f161.caller = f161;
FuzzerInjectionPoint(152);
                    try { undefined.reduce(v84); } catch (e) {}
FuzzerInjectionPoint(153);
                    const v165 = undefined?.entries;
FuzzerInjectionPoint(154);
                    let v166;
FuzzerInjectionPoint(155);
                    try { v166 = v165(); } catch (e) {}
FuzzerInjectionPoint(156);
                    const v167 = v166 ?? v166;
FuzzerInjectionPoint(157);
                    const v168 = f161();
FuzzerInjectionPoint(158);
                    const v169 = f161();
FuzzerInjectionPoint(159);
                    const t134 = v169.constructor;
FuzzerInjectionPoint(160);
                    new t134(v98, v169, v98);
FuzzerInjectionPoint(161);
                    let v172;
FuzzerInjectionPoint(162);
                    try { v172 = v169.subarray(-5.771959226483423, -5.771959226483423); } catch (e) {}
FuzzerInjectionPoint(163);
                    const v173 = v172?.constructor;
FuzzerInjectionPoint(164);
                    try { v173(9223372036854775807, v167, Map); } catch (e) {}
FuzzerInjectionPoint(165);
                    let v175 = f161();
FuzzerInjectionPoint(166);
                    [v160,v175,...BigInt64Array] = v168;
FuzzerInjectionPoint(167);
                    Date(v133);
FuzzerInjectionPoint(168);
                    const v179 = 1073741823 != 1073741823;
FuzzerInjectionPoint(169);
                    v179 || v179;
FuzzerInjectionPoint(170);
                    const v181 = !v179;
FuzzerInjectionPoint(171);
                    v181 && v181;
FuzzerInjectionPoint(172);
                    const v185 = [];
FuzzerInjectionPoint(173);
                    let v186;
FuzzerInjectionPoint(174);
                    try { v186 = v185.forEach(v145); } catch (e) {}
FuzzerInjectionPoint(175);
                    v186 ?? v186;
FuzzerInjectionPoint(176);
                    for (let v188 = 0; v188 < 32; v188++) {
FuzzerInjectionPoint(177);
                    }
FuzzerInjectionPoint(178);
                    for (let v189 = 0; v189 < 5; v189++) {
FuzzerInjectionPoint(179);
                    }
FuzzerInjectionPoint(180);
                }
FuzzerInjectionPoint(181);
                new F79();
FuzzerInjectionPoint(182);
                function f191() {
FuzzerInjectionPoint(183);
                }
FuzzerInjectionPoint(184);
                const v193 = new Promise(f37);
FuzzerInjectionPoint(185);
                v193.then(-1e-15, f33);
FuzzerInjectionPoint(186);
            },

        };
FuzzerInjectionPoint(188);
        return v195;
FuzzerInjectionPoint(189);
    }
FuzzerInjectionPoint(190);
    f33(-6.229430822036162, f33());
FuzzerInjectionPoint(191);
}
FuzzerInjectionPoint(192);
BigInt64Array[Symbol.toPrimitive] = f29;
FuzzerInjectionPoint(193);
constructor().escape(BigInt64Array);