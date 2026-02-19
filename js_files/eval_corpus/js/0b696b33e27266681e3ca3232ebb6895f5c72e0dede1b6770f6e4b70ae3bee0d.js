
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakSet();
FuzzerInjectionPoint(2);
-256 - -256;
FuzzerInjectionPoint(3);
-(-492430652n);

[-2n,v1,-164928035n,-492430652n,-2n];
FuzzerInjectionPoint(5);
const v11 = [-492430652n,v1];
FuzzerInjectionPoint(6);
[-492430652n,v11,v11,v11];
FuzzerInjectionPoint(7);
class C13 extends WeakSet {

    n(a15, a16, a17, a18) {
FuzzerInjectionPoint(9);
        super[536870889] = a15;
FuzzerInjectionPoint(10);
        const v21 = new BigUint64Array(256);
FuzzerInjectionPoint(11);
        new BigUint64Array(3773);
FuzzerInjectionPoint(12);
        new Float32Array(16);
FuzzerInjectionPoint(13);
        return v21;
FuzzerInjectionPoint(14);
    }

    static d = -2n;

}
FuzzerInjectionPoint(17);
const v28 = C13?.constructor;
FuzzerInjectionPoint(18);
try { new v28(C13); } catch (e) {}

const v30 = new C13();
FuzzerInjectionPoint(20);
try { v30.n(v1, 536870889, WeakSet, v1); } catch (e) {}
FuzzerInjectionPoint(21);
new C13();
FuzzerInjectionPoint(22);
new C13();
FuzzerInjectionPoint(23);
function f34() {
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f34.length;
FuzzerInjectionPoint(26);
const v37 = new Map();
FuzzerInjectionPoint(27);
const v38 = [v37,Map,v37];

const v39 = [v38,v38,Map,v38,v38];
FuzzerInjectionPoint(29);
const v40 = [v39,v39];

function f41(a42, a43, a44, a45) {
FuzzerInjectionPoint(31);
    a43.name;
FuzzerInjectionPoint(32);
    try { a44.splice(a45, f41); } catch (e) {}
FuzzerInjectionPoint(33);
    return { [a42]: a44, ...v37, c: a42 };
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
const v49 = f41(v38, f34, v39, v40);
FuzzerInjectionPoint(36);
const v50 = f41(v38, f34, v38, v40);
FuzzerInjectionPoint(37);
const v51 = f41(v40, f41, v40, v38);
FuzzerInjectionPoint(38);
try { new v51(v50, v50); } catch (e) {}
FuzzerInjectionPoint(39);
const v53 = /0s4L/usy;
FuzzerInjectionPoint(40);
try { v53.toString(); } catch (e) {}
FuzzerInjectionPoint(41);
/\P{Decimal_Number}/mudsiy;
FuzzerInjectionPoint(42);
const v56 = /a\nb\bc/my;
FuzzerInjectionPoint(43);
let v57 = [f34,v56,v38,v56,v56];
FuzzerInjectionPoint(44);
v57[4];
FuzzerInjectionPoint(45);
v57 = v39;
FuzzerInjectionPoint(46);
v56[v49] |= v53;

const v59 = v38 && v53;
FuzzerInjectionPoint(48);
const v62 = 2 || v39;
FuzzerInjectionPoint(49);
v62 >>> v62;
FuzzerInjectionPoint(50);
const v64 = Math.log2(v59);
FuzzerInjectionPoint(51);
let v66 = v62 ** Math.clz32(v39);
FuzzerInjectionPoint(52);
v66 / v66;
FuzzerInjectionPoint(53);
const v68 = ~v59;
FuzzerInjectionPoint(54);
const v69 = ++v66;
FuzzerInjectionPoint(55);
v69 >>> v69;
FuzzerInjectionPoint(56);
v69 >> v66;
FuzzerInjectionPoint(57);
for (const v72 in v51) {
FuzzerInjectionPoint(58);
    const v73 = f41(v39, v68, v40, v39);
FuzzerInjectionPoint(59);
    let v74;
FuzzerInjectionPoint(60);
    try { v74 = v73.test(); } catch (e) {}
FuzzerInjectionPoint(61);
    v74 ?? v74;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
[f34,Map,v40,v68,v38];
FuzzerInjectionPoint(64);
const v80 = [Map,v37];
FuzzerInjectionPoint(65);
const v81 = v80?.slice;
FuzzerInjectionPoint(66);
try { new v81(v64, v59); } catch (e) {}
FuzzerInjectionPoint(67);
const v84 = new WeakMap();
FuzzerInjectionPoint(68);
const v85 = v84?.constructor;
FuzzerInjectionPoint(69);
try { new v85(); } catch (e) {}
FuzzerInjectionPoint(70);
const v87 = [-16148.591202416457,-51.9214568897313,960446.5914759454,-1000.0];
FuzzerInjectionPoint(71);
v87[3];
FuzzerInjectionPoint(72);
const v90 = new Float64Array(v87);
FuzzerInjectionPoint(73);
v80.__proto__ = v90;
FuzzerInjectionPoint(74);
gc({ execution: "async", type: "major" });