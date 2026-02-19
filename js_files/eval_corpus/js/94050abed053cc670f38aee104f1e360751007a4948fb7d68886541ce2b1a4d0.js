
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.g = -61437;
FuzzerInjectionPoint(4);
    this.c = -61437;
FuzzerInjectionPoint(5);
    this.e = -61437;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);
const v5 = new F0();
FuzzerInjectionPoint(10);
let v6 = 9007199254740992;
FuzzerInjectionPoint(11);
v6++;
FuzzerInjectionPoint(12);
[-3,-4];
FuzzerInjectionPoint(13);
[9007199254740991,-14,4294967295,1073741824,737446141,-2147483647,-1200226039,-241717164,-268435456];
FuzzerInjectionPoint(14);
([-128,1243783049])[1];
FuzzerInjectionPoint(15);
function F14() {
FuzzerInjectionPoint(16);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v16 = new F14();
FuzzerInjectionPoint(19);
const v17 = v5?.constructor;
FuzzerInjectionPoint(20);
try { new v17(); } catch (e) {}
FuzzerInjectionPoint(21);
class C19 {

    static f;

    g = v16;

}
FuzzerInjectionPoint(25);
const v20 = new C19();
FuzzerInjectionPoint(26);
v20.b = v20;
FuzzerInjectionPoint(27);
new v17();
FuzzerInjectionPoint(28);
const v22 = C19.constructor;
FuzzerInjectionPoint(29);
v22.h = v22;
FuzzerInjectionPoint(30);
const v24 = -12 * -12;
FuzzerInjectionPoint(31);
let v26 = 2316;
FuzzerInjectionPoint(32);
v26++;
FuzzerInjectionPoint(33);
let v28 = v24 & v26;
FuzzerInjectionPoint(34);
v28++;
FuzzerInjectionPoint(35);
const v31 = new Int16Array(v26);
FuzzerInjectionPoint(36);
v31[1331] = v31;
FuzzerInjectionPoint(37);
BigUint64Array.f = BigUint64Array;
FuzzerInjectionPoint(38);
function f34() {
FuzzerInjectionPoint(39);
    const v35 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(40);
    for (let v36 = 0; v36 < 5; v36++) {
FuzzerInjectionPoint(41);
        const v37 = v36++;
FuzzerInjectionPoint(42);
        const v38 = v35 - v37;
FuzzerInjectionPoint(43);
        ArrayBuffer.length;
FuzzerInjectionPoint(44);
        const v42 = { maxByteLength: 257 };
FuzzerInjectionPoint(45);
        v42.maxByteLength;
FuzzerInjectionPoint(46);
        const v45 = new ArrayBuffer(257, v42);
FuzzerInjectionPoint(47);
        try { new Int32Array(v35, v35, v38); } catch (e) {}
FuzzerInjectionPoint(48);
        let v48;
FuzzerInjectionPoint(49);
        try { v48 = new Int32Array(Int32Array, Int32Array, 257); } catch (e) {}
FuzzerInjectionPoint(50);
        try { v48.filter(v37); } catch (e) {}
FuzzerInjectionPoint(51);
        const v50 = new Int32Array(v45);
FuzzerInjectionPoint(52);
        let v51;
FuzzerInjectionPoint(53);
        try { v51 = v50.map(v35); } catch (e) {}
FuzzerInjectionPoint(54);
        v51 ?? v51;
FuzzerInjectionPoint(55);
        v36 & v36;
FuzzerInjectionPoint(56);
        const v54 = v35[v36];
FuzzerInjectionPoint(57);
        const v55 = v54 != v54;
FuzzerInjectionPoint(58);
        [536870887,6];
FuzzerInjectionPoint(59);
        v55 || v55;
FuzzerInjectionPoint(60);
    }
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
try { f34(); } catch (e) {}
FuzzerInjectionPoint(63);
f34();
FuzzerInjectionPoint(64);
f34();
FuzzerInjectionPoint(65);
%OptimizeMaglevOnNextCall(f34);
FuzzerInjectionPoint(66);
f34();