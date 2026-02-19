
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [870912396,870912396,15];
FuzzerInjectionPoint(2);
const v4 = [v3,15,870912396,v3];
FuzzerInjectionPoint(3);
v4[1];
FuzzerInjectionPoint(4);
[9,870912396,v4,9];
FuzzerInjectionPoint(5);
const v9 = new Uint32Array(2);
FuzzerInjectionPoint(6);
try { v9.join(15); } catch (e) {}
FuzzerInjectionPoint(7);
3 << 3;
FuzzerInjectionPoint(8);
new Int32Array(3);
FuzzerInjectionPoint(9);
512 === 512;
FuzzerInjectionPoint(10);
new Int32Array(512);
FuzzerInjectionPoint(11);
const v20 = new Int8Array(8);
FuzzerInjectionPoint(12);
const v23 = new Int16Array(11);
FuzzerInjectionPoint(13);
const v25 = new Int32Array(1024);
FuzzerInjectionPoint(14);
const v26 = [11,v25];
FuzzerInjectionPoint(15);
let v27 = [v26];
FuzzerInjectionPoint(16);
class C28 {

    #b = v20;

}
FuzzerInjectionPoint(19);
const v29 = new C28();
FuzzerInjectionPoint(20);
new C28();
FuzzerInjectionPoint(21);
new C28();
FuzzerInjectionPoint(22);
[8,v20,v26,v23,1024];
FuzzerInjectionPoint(23);
function F33() {
FuzzerInjectionPoint(24);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
    this.g = -256;
FuzzerInjectionPoint(26);
    --v27;
FuzzerInjectionPoint(27);
    v20 instanceof Int16Array;
FuzzerInjectionPoint(28);
    new Uint8Array(1449);
FuzzerInjectionPoint(29);
    new Int16Array(3);
FuzzerInjectionPoint(30);
    new Int32Array(505);
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v45 = new F33();
FuzzerInjectionPoint(33);
new F33();
FuzzerInjectionPoint(34);
const v47 = new F33();
FuzzerInjectionPoint(35);
const v48 = /Z[\011]h?/mdsgi;
FuzzerInjectionPoint(36);
v48.dotAll = v48;
FuzzerInjectionPoint(37);
/(?<a>.)\k<a>/vsiy;
FuzzerInjectionPoint(38);
const v50 = /H(?=)a+b|c/mvsi;
FuzzerInjectionPoint(39);
v50.dotAll = v50;
FuzzerInjectionPoint(40);
const v51 = /FOZ[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]/mvsg;
FuzzerInjectionPoint(41);
v51.d = v51;
FuzzerInjectionPoint(42);
try { v47.m(); } catch (e) {}
FuzzerInjectionPoint(43);
for (let v53 = 0; v53 < 10; v53++) {
FuzzerInjectionPoint(44);
    v29["p" + v53] = v53;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
/[[\0]]/mvs;
FuzzerInjectionPoint(47);
const v57 = /Ka?/mvi;
FuzzerInjectionPoint(48);
v57.toPrimitive = v57;
FuzzerInjectionPoint(49);
256 / 256;
FuzzerInjectionPoint(50);
Int8Array.e = Int8Array;
FuzzerInjectionPoint(51);
Int8Array.BYTES_PER_ELEMENT = Int8Array;
FuzzerInjectionPoint(52);
const v60 = new Int8Array(256);
FuzzerInjectionPoint(53);
v60[95] = v60;
FuzzerInjectionPoint(54);
let v62;
FuzzerInjectionPoint(55);
try { v62 = new Uint32Array(3127, v45, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(56);
const v63 = new Uint32Array(3127);
FuzzerInjectionPoint(57);
const v65 = 2455 % 2455;
FuzzerInjectionPoint(58);
v65 << v65;
FuzzerInjectionPoint(59);
const v68 = new BigInt64Array(2455);
FuzzerInjectionPoint(60);
function f69() {
FuzzerInjectionPoint(61);
    return v63;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
function f70(a71, a72, a73, a74) {
FuzzerInjectionPoint(64);
    a71 << a71;
FuzzerInjectionPoint(65);
    a73[1992];
FuzzerInjectionPoint(66);
    const v77 = a71 + a71;
FuzzerInjectionPoint(67);
    v77 / v77;
FuzzerInjectionPoint(68);
    const v79 = a72 >= a72;
FuzzerInjectionPoint(69);
    const v80 = v79 && v79;
FuzzerInjectionPoint(70);
    const v82 = {

        get g() {
FuzzerInjectionPoint(72);
            v48.ignoreCase = v62;
FuzzerInjectionPoint(73);
            return this;
FuzzerInjectionPoint(74);
        },

    };
FuzzerInjectionPoint(76);
    return v80;
FuzzerInjectionPoint(77);
}
FuzzerInjectionPoint(78);
f70(256, 256, v68);