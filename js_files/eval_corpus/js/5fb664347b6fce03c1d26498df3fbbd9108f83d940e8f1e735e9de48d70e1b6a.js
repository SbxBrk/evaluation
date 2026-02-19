
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.0,-1000000.0];
FuzzerInjectionPoint(2);
const v1 = [0.4117448587960474,0.24681617636679154,-379.8235773593543,-104157.45199300372,-1000000.0,-1.0,-5.607722283452412e+307];
FuzzerInjectionPoint(3);
const v2 = [1.1035983543997857e+308,-1.22204895367706e+308,-9.05588658991303,-5.236885794756844];
FuzzerInjectionPoint(4);
const v3 = [9.699067310203931e+307];
FuzzerInjectionPoint(5);
const v4 = [-1000.0,175612.68007429224,-3.0,-2.2250738585072014e-308,7.526796921623699,-273118.0439214633,-0.0,1.0955424526639422e+308,0.032884790806541275,2.0];
FuzzerInjectionPoint(6);
const v5 = [Infinity,4.0,-1.7976931348623157e+308,-1e-15,0.3677339618423311,1.7287853765354571e+308,-9.151684011994645,-5.029741333826065e+307];
FuzzerInjectionPoint(7);
const v6 = [v5,v5,v2,v4];
FuzzerInjectionPoint(8);
const v7 = [v4,v3,v2,v0,v6];
FuzzerInjectionPoint(9);
v7[0] = v7;
FuzzerInjectionPoint(10);
const v8 = [v5,v3];
FuzzerInjectionPoint(11);
v8[256] = v8;
FuzzerInjectionPoint(12);
function F9(a11, a12, a13) {
FuzzerInjectionPoint(13);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
    try { a11.slice(v0, a12); } catch (e) {}
FuzzerInjectionPoint(15);
    a13.b = a13;
FuzzerInjectionPoint(16);
    this.f = a13;
FuzzerInjectionPoint(17);
    this.d = a11;
FuzzerInjectionPoint(18);
    this.h = v6;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v15 = new F9(v6, v5, v6);
FuzzerInjectionPoint(21);
v15.h;
FuzzerInjectionPoint(22);
const v17 = new F9(v1, v5, v6);
FuzzerInjectionPoint(23);
v17.b = v17;
FuzzerInjectionPoint(24);
const v18 = new F9(v8, v4, v3);
FuzzerInjectionPoint(25);
v18.h = v18;
FuzzerInjectionPoint(26);
new WeakMap();
FuzzerInjectionPoint(27);
new Uint8ClampedArray();
FuzzerInjectionPoint(28);
new WeakMap();
FuzzerInjectionPoint(29);
-5 != -5;
FuzzerInjectionPoint(30);
function f28() {
FuzzerInjectionPoint(31);
    Symbol.dispose;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
%OptimizeMaglevOnNextCall(f28);
FuzzerInjectionPoint(34);
function f33(a34, a35) {
FuzzerInjectionPoint(35);
    return 1;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
Set.toString = f33;
FuzzerInjectionPoint(38);
function f36(a37, a38, a39) {
FuzzerInjectionPoint(39);
    a37++;
FuzzerInjectionPoint(40);
    const v44 = {

        [Set](a42, a43) {
FuzzerInjectionPoint(42);
        },

    };
FuzzerInjectionPoint(44);
    const v45 = v44[4];
FuzzerInjectionPoint(45);
    const v46 = v44[4];
FuzzerInjectionPoint(46);
    v46 | v46;
FuzzerInjectionPoint(47);
    return v45;
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
try { new Uint32Array(Uint8ClampedArray, Float32Array, WeakMap); } catch (e) {}
FuzzerInjectionPoint(50);
const v50 = new Uint32Array();
FuzzerInjectionPoint(51);
let v52;
FuzzerInjectionPoint(52);
try { v52 = Date.setTime(); } catch (e) {}
FuzzerInjectionPoint(53);
v52 ?? v52;
FuzzerInjectionPoint(54);
const v54 = /Ga$abc+/vgy;
FuzzerInjectionPoint(55);
v54.d = v54;
FuzzerInjectionPoint(56);
const v55 = v54.unicodeSets;
FuzzerInjectionPoint(57);
v55 || v55;
FuzzerInjectionPoint(58);
const v57 = [2.2250738585072014e-308,-516551.3212629602,-2.7544129617076045,939.5692224186082];
FuzzerInjectionPoint(59);
v57[3] = v57;
FuzzerInjectionPoint(60);
class C58 {

}
FuzzerInjectionPoint(62);
const v59 = new C58();
FuzzerInjectionPoint(63);
const v60 = v59?.constructor;
FuzzerInjectionPoint(64);
try { new v60(); } catch (e) {}
FuzzerInjectionPoint(65);
const v62 = `
FuzzerInjectionPoint(66);
    function f63() {
FuzzerInjectionPoint(67);
        return f63;
FuzzerInjectionPoint(68);
    }
FuzzerInjectionPoint(69);
    function f66() {
FuzzerInjectionPoint(70);
        return 0.0;
FuzzerInjectionPoint(71);
    }
FuzzerInjectionPoint(72);
    Math.asin(f66);
FuzzerInjectionPoint(73);
    f63();
FuzzerInjectionPoint(74);
    const v69 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(75);
    class C70 extends Set {
FuzzerInjectionPoint(76);
        [v69] = v69;
FuzzerInjectionPoint(77);
    }
FuzzerInjectionPoint(78);
`;
FuzzerInjectionPoint(79);
new BigUint64Array(10, 10, v50);