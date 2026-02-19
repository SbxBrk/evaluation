
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.b = -9007199254740992;
FuzzerInjectionPoint(4);
    this.e = -9007199254740992;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
let v4 = new F0();
FuzzerInjectionPoint(8);
const v5 = new F0();
FuzzerInjectionPoint(9);
function F6(a8) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    a8.e = a8;
FuzzerInjectionPoint(12);
    this.b = a8;
FuzzerInjectionPoint(13);
    this.h = v5;
FuzzerInjectionPoint(14);
    this.c = a8;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
try { new F6(v3); } catch (e) {}
FuzzerInjectionPoint(17);
const v10 = new F6(v3);
FuzzerInjectionPoint(18);
const v11 = new F6(v5);
FuzzerInjectionPoint(19);
const v12 = new F6(v3);
FuzzerInjectionPoint(20);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(21);
    a14.e = a14;
FuzzerInjectionPoint(22);
    a15.b;
FuzzerInjectionPoint(23);
    const v26 = {

        __proto__: v11,

        [v4]: v12,

        ...a15,

        ...v4,

        get e() {
FuzzerInjectionPoint(29);
            function f19(a20, a21) {
FuzzerInjectionPoint(30);
                v4 = this;
FuzzerInjectionPoint(31);
                v10[9];
FuzzerInjectionPoint(32);
                delete a15?.c;
FuzzerInjectionPoint(33);
            }
FuzzerInjectionPoint(34);
            new Promise(f19);
FuzzerInjectionPoint(35);
            return a15;
FuzzerInjectionPoint(36);
        },

    };
FuzzerInjectionPoint(38);
    v26.g = v26;
FuzzerInjectionPoint(39);
    return v26;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f13(F6, v10, v11);
FuzzerInjectionPoint(42);
f13(v12, v12, v11);
FuzzerInjectionPoint(43);
f13(F0, v11, v12);
FuzzerInjectionPoint(44);
let v32 = 45934;
FuzzerInjectionPoint(45);
const v33 = v32--;
FuzzerInjectionPoint(46);
v33 !== v33;
FuzzerInjectionPoint(47);
function f35() {
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
const v37 = 1100 / 1100;
FuzzerInjectionPoint(50);
v37 - v37;
FuzzerInjectionPoint(51);
Uint16Array.d = Uint16Array;
FuzzerInjectionPoint(52);
Uint16Array.name;
FuzzerInjectionPoint(53);
3200 * 3200;
FuzzerInjectionPoint(54);
Int32Array.prototype = Int32Array;
FuzzerInjectionPoint(55);
const v45 = new Int32Array(f35, f35, Int32Array);
FuzzerInjectionPoint(56);
v45.length = v45;
FuzzerInjectionPoint(57);
const v47 = -2044956526 | v37;
FuzzerInjectionPoint(58);
let v49;
FuzzerInjectionPoint(59);
try { v49 = new BigInt64Array(3200, 1100, v32); } catch (e) {}
FuzzerInjectionPoint(60);
v49.b = v49;
FuzzerInjectionPoint(61);
const v50 = [-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(62);
v50[2] = v50;
FuzzerInjectionPoint(63);
const v51 = v50.fill(-2044956526);
FuzzerInjectionPoint(64);
try { v51.every(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(65);
function f53() {
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
f53.g = f53;
FuzzerInjectionPoint(68);
let v54;
FuzzerInjectionPoint(69);
try { v54 = f53.bind(3200); } catch (e) {}
FuzzerInjectionPoint(70);
try { v54(); } catch (e) {}
FuzzerInjectionPoint(71);
const v56 = v54();
FuzzerInjectionPoint(72);
v56 ?? v56;
FuzzerInjectionPoint(73);
v56 ?? v56;
FuzzerInjectionPoint(74);
function f59() {
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
let v60;
FuzzerInjectionPoint(77);
try { v60 = f53.forEach(f59); } catch (e) {}
FuzzerInjectionPoint(78);
const v61 = v60 ?? v60;
FuzzerInjectionPoint(79);
v61 ?? v61;
FuzzerInjectionPoint(80);
v47 >>> 256;
FuzzerInjectionPoint(81);
const v65 = 256 & 256;
FuzzerInjectionPoint(82);
3127 + 3127;
FuzzerInjectionPoint(83);
const v69 = new Uint32Array(3127);
FuzzerInjectionPoint(84);
v69[1000];
FuzzerInjectionPoint(85);
try { v69.slice(Uint16Array, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(86);
function f72() {
FuzzerInjectionPoint(87);
    return v69;
FuzzerInjectionPoint(88);
}
FuzzerInjectionPoint(89);
const v73 = f72?.constructor;
FuzzerInjectionPoint(90);
try { new v73(F0); } catch (e) {}
FuzzerInjectionPoint(91);
function f75(a76, a77, a78, a79) {
FuzzerInjectionPoint(92);
    a76 > a76;
FuzzerInjectionPoint(93);
    a78.c = a78;
FuzzerInjectionPoint(94);
    a79[121] = a79;
FuzzerInjectionPoint(95);
    const v81 = a76?.constructor;
FuzzerInjectionPoint(96);
    v81.name = v81;
FuzzerInjectionPoint(97);
    let v82;
FuzzerInjectionPoint(98);
    try { v82 = new a78(v65, 256, f75); } catch (e) {}
FuzzerInjectionPoint(99);
    try { v82.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(100);
    const v84 = a79.constructor;
FuzzerInjectionPoint(101);
    let v85;
FuzzerInjectionPoint(102);
    try { v85 = new v84(v50); } catch (e) {}
FuzzerInjectionPoint(103);
    try { v85.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(104);
    return a79;
FuzzerInjectionPoint(105);
}
FuzzerInjectionPoint(106);
const v87 = f75?.constructor;
FuzzerInjectionPoint(107);
try { new v87(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(108);
let v89 = f75(256, 256, BigInt64Array, v69);
FuzzerInjectionPoint(109);
v89[2693];
FuzzerInjectionPoint(110);
const v91 = v89[389];
FuzzerInjectionPoint(111);
v91 | v91;
FuzzerInjectionPoint(112);
[v89,f72,...BigInt64Array] = f72();