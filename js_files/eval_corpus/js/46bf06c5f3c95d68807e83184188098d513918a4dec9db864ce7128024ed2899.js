
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
new Uint8ClampedArray(0);
FuzzerInjectionPoint(3);
new Int8Array(11);
FuzzerInjectionPoint(4);
new Float64Array(2063);
FuzzerInjectionPoint(5);
new Float32Array(16);
FuzzerInjectionPoint(6);
const v17 = 7 >>> 7;
FuzzerInjectionPoint(7);
const v18 = v17 >> v17;
FuzzerInjectionPoint(8);
Int16Array.b = Int16Array;
FuzzerInjectionPoint(9);
Int16Array.d = Int16Array;
FuzzerInjectionPoint(10);
const v20 = new Int16Array(7);
FuzzerInjectionPoint(11);
v20[2] = v20;
FuzzerInjectionPoint(12);
Int8Array.d = Int8Array;
FuzzerInjectionPoint(13);
const v23 = new Int8Array(255);
FuzzerInjectionPoint(14);
const v28 = {

    [v18](a26, a27) {
FuzzerInjectionPoint(16);
    },

};
FuzzerInjectionPoint(18);
v28.constructor.hasOwn(1073741824);
FuzzerInjectionPoint(19);
const v31 = v23?.findLastIndex;
FuzzerInjectionPoint(20);
let v32;
FuzzerInjectionPoint(21);
try { v32 = new v31(7); } catch (e) {}
FuzzerInjectionPoint(22);
v32 ?? v32;
FuzzerInjectionPoint(23);
const v34 = v23[80];
FuzzerInjectionPoint(24);
-v34;
FuzzerInjectionPoint(25);
let v36 = v34 | v34;
FuzzerInjectionPoint(26);
v36--;
FuzzerInjectionPoint(27);
const v38 = [-653780.6925575812,1000.0];
FuzzerInjectionPoint(28);
try { v38.toString(); } catch (e) {}
FuzzerInjectionPoint(29);
let v40;
FuzzerInjectionPoint(30);
try { v40 = v38.toString(); } catch (e) {}
FuzzerInjectionPoint(31);
this.TypeError;
FuzzerInjectionPoint(32);
function f43() {
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
const v45 = Array(Array);
FuzzerInjectionPoint(35);
function f46(a47) {
FuzzerInjectionPoint(36);
    return v45;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
try { v40.italics(); } catch (e) {}
FuzzerInjectionPoint(39);
[-2.2250738585072014e-308,-1000000.0,2.2250738585072014e-308,2.220446049250313e-16,1000000000000.0,-809686.5174312326,-8.645669820806659e+307,2.220446049250313e-16,-1000000.0];
FuzzerInjectionPoint(40);
[-1000.0,-5.789468197913551e+307,-2.220446049250313e-16];
FuzzerInjectionPoint(41);
function f51() {
FuzzerInjectionPoint(42);
    const v52 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(43);
    let v53;
FuzzerInjectionPoint(44);
    try { v53 = v52.keys(); } catch (e) {}
FuzzerInjectionPoint(45);
    v53.next();
FuzzerInjectionPoint(46);
    try { v53.reduce(v23); } catch (e) {}
FuzzerInjectionPoint(47);
    for (let v56 = 0; v56 < 5; v56++) {
FuzzerInjectionPoint(48);
        const v57 = v52[v56];
FuzzerInjectionPoint(49);
        v57 >>> v57;
FuzzerInjectionPoint(50);
        const v59 = v57 >>> v57;
FuzzerInjectionPoint(51);
        v59 << v59;
FuzzerInjectionPoint(52);
        !(!(v59 == v59));
FuzzerInjectionPoint(53);
        v57 ^ v57;
FuzzerInjectionPoint(54);
        const v65 = v57 != v57;
FuzzerInjectionPoint(55);
        !(v65 || v65);
FuzzerInjectionPoint(56);
        const v69 = constructor();
FuzzerInjectionPoint(57);
        try { v69.isOneByteString(); } catch (e) {}
FuzzerInjectionPoint(58);
        const v73 = new Uint8Array(16);
FuzzerInjectionPoint(59);
        v73.includes(16);
FuzzerInjectionPoint(60);
        const v75 = v65 || v65;
FuzzerInjectionPoint(61);
        const v76 = v75 && v75;
FuzzerInjectionPoint(62);
        v76 && v76;
FuzzerInjectionPoint(63);
        const v78 = v76 || v76;
FuzzerInjectionPoint(64);
        function f79(a80) {
FuzzerInjectionPoint(65);
        }
FuzzerInjectionPoint(66);
        ("h").split(/S[x]/mvgy, /ee(?:a?)*xyz{1,32}?/mvsiy);
FuzzerInjectionPoint(67);
        v78 || v78;
FuzzerInjectionPoint(68);
        const v86 = v75 && v75;
FuzzerInjectionPoint(69);
        function f87(a88, a89) {
FuzzerInjectionPoint(70);
            return a89;
FuzzerInjectionPoint(71);
        }
FuzzerInjectionPoint(72);
        class C90 {

            static {
FuzzerInjectionPoint(74);
                function f92() {
FuzzerInjectionPoint(75);
                    return C90;
FuzzerInjectionPoint(76);
                }
FuzzerInjectionPoint(77);
                for (const v93 in this) {
FuzzerInjectionPoint(78);
                }
FuzzerInjectionPoint(79);
            }

        }
FuzzerInjectionPoint(81);
        v86 || v86;
FuzzerInjectionPoint(82);
    }
FuzzerInjectionPoint(83);
    return v52;
FuzzerInjectionPoint(84);
}
FuzzerInjectionPoint(85);
const v95 = f51();
FuzzerInjectionPoint(86);
v95[5] = v95;
FuzzerInjectionPoint(87);
f51();
FuzzerInjectionPoint(88);
%OptimizeMaglevOnNextCall(f51);
FuzzerInjectionPoint(89);
f51();