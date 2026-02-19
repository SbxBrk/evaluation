
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float64Array(8);
FuzzerInjectionPoint(2);
function f9() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v11 = new Map();
FuzzerInjectionPoint(5);
const v12 = [v11,Map,v11];
FuzzerInjectionPoint(6);
const v13 = [v12,v12,Map,v12,v12];
FuzzerInjectionPoint(7);
const v14 = [v13,v13];
FuzzerInjectionPoint(8);
function f15(a16, a17, a18, a19) {
FuzzerInjectionPoint(9);
    return { [a16]: a18, ...v11, c: a16 };
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f15(v12, f9, v13, v14);
FuzzerInjectionPoint(12);
f15(v12, f9, v12, v14);
FuzzerInjectionPoint(13);
const v23 = f15(v14, f15, v14, v12);
FuzzerInjectionPoint(14);
const v24 = /0s4L/usy;
FuzzerInjectionPoint(15);
/\P{Decimal_Number}/mudsiy;
FuzzerInjectionPoint(16);
const v26 = /a\nb\bc/my;
FuzzerInjectionPoint(17);
let v27 = [f9,v26,v12,v26,v26];
FuzzerInjectionPoint(18);
v27 = v13;
FuzzerInjectionPoint(19);
v26[v11] |= v24;
FuzzerInjectionPoint(20);
const v28 = v12 && v24;
FuzzerInjectionPoint(21);
const v31 = 2 || v13;
FuzzerInjectionPoint(22);
Math.log2(v28);
FuzzerInjectionPoint(23);
Math.clz32(v13);
FuzzerInjectionPoint(24);
let v34 = v31 ** v28;
FuzzerInjectionPoint(25);
const v35 = ~v28;
FuzzerInjectionPoint(26);
++v34 >> v13;
FuzzerInjectionPoint(27);
for (const v38 in v23) {
FuzzerInjectionPoint(28);
    const v39 = f15(v13, v35, v14, v13);
FuzzerInjectionPoint(29);
    try { v39.test(); } catch (e) {}
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
[f9,Map,v14,v13,v12];
FuzzerInjectionPoint(32);
const v45 = [Map,v11];
FuzzerInjectionPoint(33);
new WeakMap();
FuzzerInjectionPoint(34);
const v50 = new Float64Array([-16148.591202416457,-51.9214568897313,960446.5914759454,-1000.0]);
FuzzerInjectionPoint(35);
v45.__proto__ = v50;
FuzzerInjectionPoint(36);
gc({ execution: "async", type: "major" });
FuzzerInjectionPoint(37);
new Float64Array(8);
FuzzerInjectionPoint(38);
new Int8Array(224);
FuzzerInjectionPoint(39);
Array(30321);
FuzzerInjectionPoint(40);