
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f7(a8, a9) {
FuzzerInjectionPoint(4);
    const v10 = {

        10: a9,

        e: "g",

        ...a9,

        b: 4294967296,

        h: f0,

        c: "980347881",

        d: "980347881",

        a: f0,

        g: "g",

        8: f0,

        f: "h",

        __proto__: "h",

    };
FuzzerInjectionPoint(18);
    return v10;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f7(f7(4294967296, "g"), "980347881");
FuzzerInjectionPoint(21);
f7(f7, "h");
FuzzerInjectionPoint(22);
new BigInt64Array(3115);
FuzzerInjectionPoint(23);
new Int8Array(64);
FuzzerInjectionPoint(24);
new Int16Array(172);
FuzzerInjectionPoint(25);
const v25 = [-0.0,468837.3504419422,-8.723847998167273e+307,0.2916905820362411,0.6303412331982137,564448.0637372055,2.220446049250313e-16,-1000000000000.0,-1.7863042030702885e+308];
FuzzerInjectionPoint(26);
function f28() {
FuzzerInjectionPoint(27);
    for (let v29 = 0; v29 < 5; v29++) {
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    const v30 = delete Symbol[v25];
FuzzerInjectionPoint(30);
    v30 || v30;
FuzzerInjectionPoint(31);
    function f32() {
FuzzerInjectionPoint(32);
        const v48 = {

            valueOf(a37, a38) {
FuzzerInjectionPoint(34);
                let {"a":v40,"d":v41,"h":v42,...v43} = a37;
FuzzerInjectionPoint(35);
                return this;
FuzzerInjectionPoint(36);
            },

            d: 1000.0,

            h: NaN,

            get b() {
FuzzerInjectionPoint(40);
                const v46 = this[10];
FuzzerInjectionPoint(41);
                eval(v46, 4.0, v46, v46, v46);
FuzzerInjectionPoint(42);
                return 1000.0;
FuzzerInjectionPoint(43);
            },

        };
FuzzerInjectionPoint(45);
        return v48;
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    function f49(a50, a51) {
FuzzerInjectionPoint(48);
        try { a51.call(a51); } catch (e) {}
FuzzerInjectionPoint(49);
        try {
FuzzerInjectionPoint(50);
        } catch(e53) {
FuzzerInjectionPoint(51);
            Uint8ClampedArray - -5.0;
FuzzerInjectionPoint(52);
        } finally {
FuzzerInjectionPoint(53);
        }
FuzzerInjectionPoint(54);
        return a50;
FuzzerInjectionPoint(55);
    }
FuzzerInjectionPoint(56);
    f49(f49, f49);
FuzzerInjectionPoint(57);
    %OptimizeFunctionOnNextCall(f49);
FuzzerInjectionPoint(58);
    f32();
FuzzerInjectionPoint(59);
    f32();
FuzzerInjectionPoint(60);
    f32();
FuzzerInjectionPoint(61);
    22049 / 22049;
FuzzerInjectionPoint(62);
    let v65 = 1000;
FuzzerInjectionPoint(63);
    v65++;
FuzzerInjectionPoint(64);
    const v69 = new ArrayBuffer(0, ArrayBuffer);
FuzzerInjectionPoint(65);
    const v70 = v69.slice;
FuzzerInjectionPoint(66);
    try { v70.bind(f49); } catch (e) {}
FuzzerInjectionPoint(67);
    try { v70.call(0); } catch (e) {}
FuzzerInjectionPoint(68);
    const v74 = new Int32Array(v65);
FuzzerInjectionPoint(69);
    const v75 = v74?.constructor;
FuzzerInjectionPoint(70);
    try { new v75(ArrayBuffer, v69, v74); } catch (e) {}
FuzzerInjectionPoint(71);
    new Int8Array(1);
FuzzerInjectionPoint(72);
    (4294967295).Error;
FuzzerInjectionPoint(73);
    function f81() {
FuzzerInjectionPoint(74);
        typeof {} === "function";
FuzzerInjectionPoint(75);
        return "function";
FuzzerInjectionPoint(76);
    }
FuzzerInjectionPoint(77);
    %OptimizeMaglevOnNextCall(f81);
FuzzerInjectionPoint(78);
    241 - 241;
FuzzerInjectionPoint(79);
    try { new Int32Array(f49, 22049, f49); } catch (e) {}
FuzzerInjectionPoint(80);
    new Int32Array(241);
FuzzerInjectionPoint(81);
    let v92;
FuzzerInjectionPoint(82);
    try { v92 = WeakMap(); } catch (e) {}
FuzzerInjectionPoint(83);
    v92 ?? v92;
FuzzerInjectionPoint(84);
    const v97 = Math.asinh(512);
FuzzerInjectionPoint(85);
    v97 * v97;
FuzzerInjectionPoint(86);
    try { constructor(); } catch (e) {}
FuzzerInjectionPoint(87);
    const v103 = constructor().Intl;
FuzzerInjectionPoint(88);
    const v104 = v103?.RelativeTimeFormat;
FuzzerInjectionPoint(89);
    try { new v104(); } catch (e) {}
FuzzerInjectionPoint(90);
    const v106 = v103.ListFormat;
FuzzerInjectionPoint(91);
    try { v106.apply(WeakMap, 4294967295); } catch (e) {}
FuzzerInjectionPoint(92);
    const v109 = this.d8.debugger;
FuzzerInjectionPoint(93);
    v109.enable(v92, v92, v109, v109);
FuzzerInjectionPoint(94);
    const v111 = Date.parse();
FuzzerInjectionPoint(95);
    const v112 = v111 >>> v111;
FuzzerInjectionPoint(96);
    const v113 = v112 & v112;
FuzzerInjectionPoint(97);
    const v114 = Date();
FuzzerInjectionPoint(98);
    const v115 = v114.setFullYear;
FuzzerInjectionPoint(99);
    let v116;
FuzzerInjectionPoint(100);
    try { v116 = v115(v115, v115, v111, f28, v115); } catch (e) {}
FuzzerInjectionPoint(101);
    const v117 = v116 ?? v113;
FuzzerInjectionPoint(102);
    const v118 = v117 ?? v117;
FuzzerInjectionPoint(103);
    class C120 {

    }
FuzzerInjectionPoint(105);
    const v121 = new C120();
FuzzerInjectionPoint(106);
    Object.defineProperty(v121, "constructor", { writable: true, configurable: true, value: Date });
FuzzerInjectionPoint(107);
    const v122 = v121.constructor;
FuzzerInjectionPoint(108);
    const t106 = v121.constructor;
FuzzerInjectionPoint(109);
    const v124 = t106();
FuzzerInjectionPoint(110);
    const v125 = v121.toString();
FuzzerInjectionPoint(111);
    const v126 = v125.search();
FuzzerInjectionPoint(112);
    const v127 = v121.constructor;
FuzzerInjectionPoint(113);
    const v128 = v127.name;
FuzzerInjectionPoint(114);
    let v129;
FuzzerInjectionPoint(115);
    try { v129 = v128.valueOf(); } catch (e) {}
FuzzerInjectionPoint(116);
    const v130 = v129.blink(v114, v113, v25);
FuzzerInjectionPoint(117);
    const v131 = v127(v127, -818002.8789015386, v25);
FuzzerInjectionPoint(118);
    const t117 = v131.constructor;
FuzzerInjectionPoint(119);
    const v133 = t117(v126);
FuzzerInjectionPoint(120);
    const t118 = v131.constructor;
FuzzerInjectionPoint(121);
    const v135 = new t118();
FuzzerInjectionPoint(122);
    const t121 = v135.constructor;
FuzzerInjectionPoint(123);
    t121(v118, v122);
FuzzerInjectionPoint(124);
    const v138 = new C120();
FuzzerInjectionPoint(125);
    const v139 = v138.constructor;
FuzzerInjectionPoint(126);
    new v139(v139, C120, v130);
FuzzerInjectionPoint(127);
    const v141 = v138.constructor;
FuzzerInjectionPoint(128);
    const t126 = v138.constructor;
FuzzerInjectionPoint(129);
    const v143 = new t126();
FuzzerInjectionPoint(130);
    const t129 = v143.constructor;
FuzzerInjectionPoint(131);
    new t129();
FuzzerInjectionPoint(132);
    const v146 = C120.constructor;
FuzzerInjectionPoint(133);
    try { v146.create(-818002.8789015386, v125); } catch (e) {}
FuzzerInjectionPoint(134);
    const v148 = v138.constructor;
FuzzerInjectionPoint(135);
    const v149 = v148.g;
FuzzerInjectionPoint(136);
    try { v149(Date, v114); } catch (e) {}
FuzzerInjectionPoint(137);
    v148.g = v148;
FuzzerInjectionPoint(138);
    const v151 = new C120();
FuzzerInjectionPoint(139);
    const v152 = v151.__lookupGetter__;
FuzzerInjectionPoint(140);
    try { v152(); } catch (e) {}
FuzzerInjectionPoint(141);
    const t140 = v151.constructor;
FuzzerInjectionPoint(142);
    const v155 = new t140();
FuzzerInjectionPoint(143);
    const t142 = v155.constructor;
FuzzerInjectionPoint(144);
    const v157 = new t142();
FuzzerInjectionPoint(145);
    v157.constructor;
FuzzerInjectionPoint(146);
    const v159 = [Date,Date,Date];
FuzzerInjectionPoint(147);
    const v160 = v159.forEach;
FuzzerInjectionPoint(148);
    let v161;
FuzzerInjectionPoint(149);
    try { v161 = v160(); } catch (e) {}
FuzzerInjectionPoint(150);
    v161 ?? v161;
FuzzerInjectionPoint(151);
    const v163 = v159.concat(v141);
FuzzerInjectionPoint(152);
    let v164;
FuzzerInjectionPoint(153);
    try { v164 = v163.some(v124); } catch (e) {}
FuzzerInjectionPoint(154);
    const v165 = v164 ?? v164;
FuzzerInjectionPoint(155);
    let v166;
FuzzerInjectionPoint(156);
    try { v166 = v163.concat(v128, v165); } catch (e) {}
FuzzerInjectionPoint(157);
    const v167 = v166[1];
FuzzerInjectionPoint(158);
    v167 ?? v167;
FuzzerInjectionPoint(159);
    const v169 = Reflect.construct(Date, v159);
FuzzerInjectionPoint(160);
    const v170 = v169.setFullYear(256, f28, v133);
FuzzerInjectionPoint(161);
    v170 % v170;
FuzzerInjectionPoint(162);
    const v172 = v169.getUTCMinutes();
FuzzerInjectionPoint(163);
    const v173 = v172 & v172;
FuzzerInjectionPoint(164);
    v173 > v173;
FuzzerInjectionPoint(165);
    const v175 = v172 >> v172;
FuzzerInjectionPoint(166);
    v175 !== v175;
FuzzerInjectionPoint(167);
    let v177 = 1;
FuzzerInjectionPoint(168);
    v177--;
FuzzerInjectionPoint(169);
    const v179 = {};
FuzzerInjectionPoint(170);
    function f180() {
FuzzerInjectionPoint(171);
    }
FuzzerInjectionPoint(172);
    function f181(a182) {
FuzzerInjectionPoint(173);
    }
FuzzerInjectionPoint(174);
}
FuzzerInjectionPoint(175);
f28();