
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.g = -33950;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F0();
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
const v5 = new F0();
FuzzerInjectionPoint(8);
v5.g;
FuzzerInjectionPoint(9);
4096 & 4096;
FuzzerInjectionPoint(10);
const v11 = [-9007199254740990,2011,-43565,62615,2];
FuzzerInjectionPoint(11);
v11[0];
FuzzerInjectionPoint(12);
const v13 = [1024];
FuzzerInjectionPoint(13);
function f14(a15, a16) {
FuzzerInjectionPoint(14);
    a15 ?? a15;
FuzzerInjectionPoint(15);
    a16 ?? a16;
FuzzerInjectionPoint(16);
    new BigUint64Array(459);
FuzzerInjectionPoint(17);
    return 4096;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
try { f14(v11, -9223372036854775808); } catch (e) {}
FuzzerInjectionPoint(20);
Object.defineProperty(v13, "toString", { writable: true, enumerable: true, value: f14 });
FuzzerInjectionPoint(21);
const v23 = [9007199254740991];
FuzzerInjectionPoint(22);
-39962 & -39962;
FuzzerInjectionPoint(23);
function f28() {
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
class C29 extends f28 {

}
FuzzerInjectionPoint(27);
try { new C29(); } catch (e) {}
FuzzerInjectionPoint(28);
try { ("Mu").blink(); } catch (e) {}
FuzzerInjectionPoint(29);
function f33() {
FuzzerInjectionPoint(30);
    const v34 = {};
FuzzerInjectionPoint(31);
    v34.b = v34;
FuzzerInjectionPoint(32);
    return v34;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
let v35 = f33();
FuzzerInjectionPoint(35);
Object.defineProperty(v35, "toString", { writable: true, configurable: true, enumerable: true, value: f14 });
FuzzerInjectionPoint(36);
const v36 = v35?.b;
FuzzerInjectionPoint(37);
v36.valueOf = f33;
FuzzerInjectionPoint(38);
let v37;
FuzzerInjectionPoint(39);
try { v37 = new v36(); } catch (e) {}
FuzzerInjectionPoint(40);
v37 ?? v37;
FuzzerInjectionPoint(41);
const v39 = [-865879.4747004735];
FuzzerInjectionPoint(42);
BigUint64Array.c = BigUint64Array;
FuzzerInjectionPoint(43);
function f41(a42, a43) {
FuzzerInjectionPoint(44);
    a42 ?? a42;
FuzzerInjectionPoint(45);
    const v47 = new Uint32Array(3127);
FuzzerInjectionPoint(46);
    function f48() {
FuzzerInjectionPoint(47);
        return v47;
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    return v23;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
BigUint64Array.valueOf = f41;
FuzzerInjectionPoint(52);
Float32Array.BYTES_PER_ELEMENT = Float32Array;
FuzzerInjectionPoint(53);
Float32Array[2] = Float32Array;
FuzzerInjectionPoint(54);
const v50 = new Float32Array(Float32Array);
FuzzerInjectionPoint(55);
function f51() {
FuzzerInjectionPoint(56);
    -163530867 * -163530867;
FuzzerInjectionPoint(57);
    const v54 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(58);
    v54[0];
FuzzerInjectionPoint(59);
    v54.constructor = f51;
FuzzerInjectionPoint(60);
    try { v54.slice(v13, "Mu"); } catch (e) {}
FuzzerInjectionPoint(61);
    v54.at(BigUint64Array);
FuzzerInjectionPoint(62);
    for (let v58 = 0; v58 < 5; v58++) {
FuzzerInjectionPoint(63);
        const v59 = v58 * v58;
FuzzerInjectionPoint(64);
        v59 + v59;
FuzzerInjectionPoint(65);
        const v61 = v58 - v58;
FuzzerInjectionPoint(66);
        v61 - v61;
FuzzerInjectionPoint(67);
        const v63 = v54[v58];
FuzzerInjectionPoint(68);
        v63 & v63;
FuzzerInjectionPoint(69);
        -v63;
FuzzerInjectionPoint(70);
        ~(v35--);
FuzzerInjectionPoint(71);
        const v68 = [v63];
FuzzerInjectionPoint(72);
        try { v68.push(v13); } catch (e) {}
FuzzerInjectionPoint(73);
        let v70 = v68[0];
FuzzerInjectionPoint(74);
        v70++;
FuzzerInjectionPoint(75);
        v68[0];
FuzzerInjectionPoint(76);
    }
FuzzerInjectionPoint(77);
    function f74(a75) {
FuzzerInjectionPoint(78);
        a75 >>> a75;
FuzzerInjectionPoint(79);
        const v77 = a75 / a75;
FuzzerInjectionPoint(80);
        v77 >> v77;
FuzzerInjectionPoint(81);
        const v82 = {

            a: -4294967295,

            a: -163530867,

            ...v39,

            get f() {
FuzzerInjectionPoint(86);
            },

            set b(a81) {
FuzzerInjectionPoint(88);
                super[a81] = this;
FuzzerInjectionPoint(89);
            },

        };
FuzzerInjectionPoint(91);
        v82[0] = v82;
FuzzerInjectionPoint(92);
    }
FuzzerInjectionPoint(93);
    const v83 = f74?.constructor;
FuzzerInjectionPoint(94);
    try { new v83(-39962); } catch (e) {}
FuzzerInjectionPoint(95);
    f74(-4294967295);
FuzzerInjectionPoint(96);
    Symbol.e = Symbol;
FuzzerInjectionPoint(97);
    let v87;
FuzzerInjectionPoint(98);
    try { v87 = new Symbol(); } catch (e) {}
FuzzerInjectionPoint(99);
    v87 ?? v87;
FuzzerInjectionPoint(100);
    const v89 = v87 ?? v87;
FuzzerInjectionPoint(101);
    v89 ?? v89;
FuzzerInjectionPoint(102);
    let v92;
FuzzerInjectionPoint(103);
    try { v92 = new Uint8ClampedArray(v50, Uint8ClampedArray, "Mu"); } catch (e) {}
FuzzerInjectionPoint(104);
    const v93 = v92[2];
FuzzerInjectionPoint(105);
    v93 % v93;
FuzzerInjectionPoint(106);
    1 !== 1;
FuzzerInjectionPoint(107);
    const v97 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(108);
    function f98() {
FuzzerInjectionPoint(109);
        let v99 = -15;
FuzzerInjectionPoint(110);
        v99++;
FuzzerInjectionPoint(111);
        return 128;
FuzzerInjectionPoint(112);
    }
FuzzerInjectionPoint(113);
    v97[Symbol.toPrimitive] = f98;
FuzzerInjectionPoint(114);
    v97[0] = v97;
FuzzerInjectionPoint(115);
}
FuzzerInjectionPoint(116);
let v103;
FuzzerInjectionPoint(117);
try { v103 = new f51(); } catch (e) {}
FuzzerInjectionPoint(118);
v103.g = v103;
FuzzerInjectionPoint(119);
const v104 = f51();
FuzzerInjectionPoint(120);
v104 ?? v104;
FuzzerInjectionPoint(121);
const v106 = f51();
FuzzerInjectionPoint(122);
v106 ?? v106;
FuzzerInjectionPoint(123);
%OptimizeMaglevOnNextCall(f51);
FuzzerInjectionPoint(124);
f51();