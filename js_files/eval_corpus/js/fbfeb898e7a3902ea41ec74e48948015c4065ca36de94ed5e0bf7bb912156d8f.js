
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v2 = new Map();
FuzzerInjectionPoint(3);
const v10 = {};
FuzzerInjectionPoint(4);
function f11(a12, a13, a14) {
FuzzerInjectionPoint(5);
    const v15 = a13 ?? a13;
FuzzerInjectionPoint(6);
    const v16 = v2 ?? a14;
FuzzerInjectionPoint(7);
    try { v16.set(a13); } catch (e) {}
FuzzerInjectionPoint(8);
    function F18(a20, a21) {
FuzzerInjectionPoint(9);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
        try { this.propertyIsEnumerable(); } catch (e) {}
FuzzerInjectionPoint(11);
        this.g = a21;
FuzzerInjectionPoint(12);
        this.b = v16;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    new F18(32027, 32027);
FuzzerInjectionPoint(15);
    new F18(v15, 4294967296);
FuzzerInjectionPoint(16);
    new F18(4294967296, 2);
FuzzerInjectionPoint(17);
    a13 ?? a13;
FuzzerInjectionPoint(18);
    function f27() {
FuzzerInjectionPoint(19);
        return Float64Array;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    new F18(a14, -2);
FuzzerInjectionPoint(22);
    new f27();
FuzzerInjectionPoint(23);
    try { Uint16Array(); } catch (e) {}
FuzzerInjectionPoint(24);
    const v32 = new Uint16Array();
FuzzerInjectionPoint(25);
    v32.d = v32;
FuzzerInjectionPoint(26);
    class C33 {

    }
FuzzerInjectionPoint(28);
    let v34;
FuzzerInjectionPoint(29);
    try { v34 = C33(); } catch (e) {}
FuzzerInjectionPoint(30);
    C33.prototype = C33;
FuzzerInjectionPoint(31);
    try { a12(); } catch (e) {}
FuzzerInjectionPoint(32);
    const v37 = Symbol.name;
FuzzerInjectionPoint(33);
    v37.codePointAt(v34);
FuzzerInjectionPoint(34);
    const v39 = v37.substring(v37, a13);
FuzzerInjectionPoint(35);
    let v40;
FuzzerInjectionPoint(36);
    try { v40 = v39.italics(); } catch (e) {}
FuzzerInjectionPoint(37);
    const v41 = v39.constructor;
FuzzerInjectionPoint(38);
    let v42;
FuzzerInjectionPoint(39);
    try { v42 = new v41(v0); } catch (e) {}
FuzzerInjectionPoint(40);
    const v43 = v42.fontcolor;
FuzzerInjectionPoint(41);
    try { v43(); } catch (e) {}
FuzzerInjectionPoint(42);
    const v45 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(43);
    let v46;
FuzzerInjectionPoint(44);
    try { v46 = v45.every(Symbol); } catch (e) {}
FuzzerInjectionPoint(45);
    try { v45.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(46);
    let {...v48} = v10;
FuzzerInjectionPoint(47);
    v10.d = a14;
FuzzerInjectionPoint(48);
    const v49 = [2,Float64Array,v0,a14];
FuzzerInjectionPoint(49);
    let v50;
FuzzerInjectionPoint(50);
    try { v50 = v49(v46); } catch (e) {}
FuzzerInjectionPoint(51);
    v49.f = v49;
FuzzerInjectionPoint(52);
    const v51 = [];
FuzzerInjectionPoint(53);
    const v52 = v51.push(v32);
FuzzerInjectionPoint(54);
    v51[2] = v51;
FuzzerInjectionPoint(55);
    let v53;
FuzzerInjectionPoint(56);
    try { v53 = v51.flat(v52); } catch (e) {}
FuzzerInjectionPoint(57);
    const v54 = v53?.forEach;
FuzzerInjectionPoint(58);
    let v55;
FuzzerInjectionPoint(59);
    try { v55 = v54(); } catch (e) {}
FuzzerInjectionPoint(60);
    try { v32.setDate(v50, v55, v42, v40, v10); } catch (e) {}
FuzzerInjectionPoint(61);
    v48.c = a12;
FuzzerInjectionPoint(62);
    let v57 = v48++;
FuzzerInjectionPoint(63);
    v57--;
FuzzerInjectionPoint(64);
    return a13;
FuzzerInjectionPoint(65);
}
FuzzerInjectionPoint(66);
const t65 = f11.prototype.constructor;
FuzzerInjectionPoint(67);
t65(Uint32Array, Uint32Array);
FuzzerInjectionPoint(68);
const t66 = f11(Uint32Array, v10, f11).d;
FuzzerInjectionPoint(69);
t66(4, Map);
FuzzerInjectionPoint(70);
f11();
FuzzerInjectionPoint(71);
%OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(72);
f11(v0, f11);