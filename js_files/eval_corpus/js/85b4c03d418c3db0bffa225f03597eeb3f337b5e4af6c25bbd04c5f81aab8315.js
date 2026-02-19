
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v8 = {

        h: "multiline",

        toString(a5, a6) {
FuzzerInjectionPoint(5);
            super.getUTCMilliseconds();
FuzzerInjectionPoint(6);
            return 1e-15;
FuzzerInjectionPoint(7);
        },

        d: 1e-15,

        g: -63465,

    };
FuzzerInjectionPoint(11);
    return v8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v9 = f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
const v12 = new Map();
FuzzerInjectionPoint(16);
try { new v12(v12, f0); } catch (e) {}
FuzzerInjectionPoint(17);
let v14;
FuzzerInjectionPoint(18);
try { v14 = v12.clear(); } catch (e) {}
FuzzerInjectionPoint(19);
v14 ?? v14;
FuzzerInjectionPoint(20);
function f16() {
FuzzerInjectionPoint(21);
    return Map;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
class C17 {

}
FuzzerInjectionPoint(25);
C17.length;
FuzzerInjectionPoint(26);
const v19 = C17?.__defineSetter__;
FuzzerInjectionPoint(27);
try { new v19(); } catch (e) {}
FuzzerInjectionPoint(28);
const v21 = new C17(Map);
FuzzerInjectionPoint(29);
v21.prototype;
FuzzerInjectionPoint(30);
const v23 = new C17(f0, v9);
FuzzerInjectionPoint(31);
try { v23.valueOf(); } catch (e) {}
FuzzerInjectionPoint(32);
const v25 = new C17(v12);
FuzzerInjectionPoint(33);
v25.e = v25;
FuzzerInjectionPoint(34);
const v26 = v25?.constructor;
FuzzerInjectionPoint(35);
let v27;
FuzzerInjectionPoint(36);
try { v27 = new v26(v25, v23); } catch (e) {}
FuzzerInjectionPoint(37);
function f28() {
FuzzerInjectionPoint(38);
    return v25;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
[-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(41);
const v30 = [-618929.749422007,-1.762852864883878e+308,1.7976931348623157e+308,0.0,-3.0,2.0,976.8239069974177,1e-15];
FuzzerInjectionPoint(42);
const v31 = v30?.indexOf;
FuzzerInjectionPoint(43);
try { new v31(); } catch (e) {}
FuzzerInjectionPoint(44);
const v33 = v30?.includes;
FuzzerInjectionPoint(45);
try { v33(); } catch (e) {}
FuzzerInjectionPoint(46);
[5.0,4.0];
FuzzerInjectionPoint(47);
1655 + 1655;
FuzzerInjectionPoint(48);
241 >>> 241;
FuzzerInjectionPoint(49);
let v41;
FuzzerInjectionPoint(50);
try { v41 = new BigUint64Array(f0, f0, f0); } catch (e) {}
FuzzerInjectionPoint(51);
const v42 = v41.constructor;
FuzzerInjectionPoint(52);
try { new v42(v41, v41, v27); } catch (e) {}
FuzzerInjectionPoint(53);
new BigUint64Array();
FuzzerInjectionPoint(54);
function f45() {
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
f45.arguments = f45;
FuzzerInjectionPoint(57);
function f46() {
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
[];
FuzzerInjectionPoint(60);
[f45,f45,f45];
FuzzerInjectionPoint(61);
class C49 extends f46 {

    static #a;

    get h() {
FuzzerInjectionPoint(64);
        const v51 = %WasmArray();
FuzzerInjectionPoint(65);
        Math.asin();
FuzzerInjectionPoint(66);
        !v51;
FuzzerInjectionPoint(67);
        Math.clz32();
FuzzerInjectionPoint(68);
        Math.cosh(13);
FuzzerInjectionPoint(69);
        return 2147483647;
FuzzerInjectionPoint(70);
    }

}
FuzzerInjectionPoint(72);
new C49();
FuzzerInjectionPoint(73);
new C49();
FuzzerInjectionPoint(74);
const v62 = new C49();
FuzzerInjectionPoint(75);
try { new v62(); } catch (e) {}
FuzzerInjectionPoint(76);
new C49();
FuzzerInjectionPoint(77);
-14 + -14;
FuzzerInjectionPoint(78);
let v67 = 4;
FuzzerInjectionPoint(79);
v67--;
FuzzerInjectionPoint(80);
let v69 = 256;
FuzzerInjectionPoint(81);
Int8Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(82);
new Int8Array();
FuzzerInjectionPoint(83);
3127 - 3127;
FuzzerInjectionPoint(84);
const v76 = new Uint32Array(3127);
FuzzerInjectionPoint(85);
try { v76.join(f45); } catch (e) {}
FuzzerInjectionPoint(86);
new BigInt64Array(2455);
FuzzerInjectionPoint(87);
function f81() {
FuzzerInjectionPoint(88);
    return v76;
FuzzerInjectionPoint(89);
}
FuzzerInjectionPoint(90);
let v82;
FuzzerInjectionPoint(91);
try { v82 = f81.call(v21); } catch (e) {}
FuzzerInjectionPoint(92);
v82[1048];
FuzzerInjectionPoint(93);
function f84(a85, a86, a87, a88) {
FuzzerInjectionPoint(94);
    a85 >>> a85;
FuzzerInjectionPoint(95);
    a85 ?? a85;
FuzzerInjectionPoint(96);
    const v91 = {};
FuzzerInjectionPoint(97);
}
FuzzerInjectionPoint(98);
f84(3127, v69, f84, 2455);
FuzzerInjectionPoint(99);
const v93 = f81();
FuzzerInjectionPoint(100);
f81()[2024];
FuzzerInjectionPoint(101);
f81();
FuzzerInjectionPoint(102);
%OptimizeMaglevOnNextCall(f81);
FuzzerInjectionPoint(103);
let v97 = f81();
FuzzerInjectionPoint(104);
v97[1297];
FuzzerInjectionPoint(105);
[v69,v97,...BigInt64Array] = v93;