
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v2 = new Map();
FuzzerInjectionPoint(4);
const v3 = [v2,Map,v2];
FuzzerInjectionPoint(5);
const v4 = [v3,v3,Map,v3,v3];
FuzzerInjectionPoint(6);
const v5 = [v4,v4];
FuzzerInjectionPoint(7);
function f6(a7, a8, a9, a10) {
FuzzerInjectionPoint(8);
    return { [a7]: a9, ...v2, c: a7 };
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f6(v3, f0, v4, v5);
FuzzerInjectionPoint(11);
f6(v3, f0, v3, v5);
FuzzerInjectionPoint(12);
const v14 = f6(v5, f6, v5, v3);
FuzzerInjectionPoint(13);
const v15 = /0s4L/usy;
FuzzerInjectionPoint(14);
/\P{Decimal_Number}/mudsiy;
FuzzerInjectionPoint(15);
const v17 = /a\nb\bc/my;
FuzzerInjectionPoint(16);
let v18 = [f0,v17,v3,v17,v17];
FuzzerInjectionPoint(17);
v18 = v4;
FuzzerInjectionPoint(18);
v17[v2] |= v15;
FuzzerInjectionPoint(19);
const v19 = v3 && v15;
FuzzerInjectionPoint(20);
const v22 = 2 || v4;
FuzzerInjectionPoint(21);
Math.log2(v19);
FuzzerInjectionPoint(22);
Math.clz32(v4);
FuzzerInjectionPoint(23);
let v25 = v22 ** v19;
FuzzerInjectionPoint(24);
const v26 = ~v19;
FuzzerInjectionPoint(25);
++v25 >> v4;
FuzzerInjectionPoint(26);
for (const v29 in v14) {
FuzzerInjectionPoint(27);
    const v30 = f6(v4, v26, v5, v4);
FuzzerInjectionPoint(28);
    try { v30.test(); } catch (e) {}
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
[f0,Map,v5,v4,v3];
FuzzerInjectionPoint(31);
const v36 = [Map,v2];
FuzzerInjectionPoint(32);
new WeakMap();
FuzzerInjectionPoint(33);
const v41 = new Float64Array([-16148.591202416457,-51.9214568897313,960446.5914759454,-1000.0]);
FuzzerInjectionPoint(34);
v36.__proto__ = v41;
FuzzerInjectionPoint(35);
gc({ execution: "async", type: "major" });
FuzzerInjectionPoint(36);