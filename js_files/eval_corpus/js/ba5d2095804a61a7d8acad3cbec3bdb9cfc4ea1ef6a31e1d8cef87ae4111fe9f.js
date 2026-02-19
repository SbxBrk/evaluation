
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
const v6 = /0s4L/usy;
FuzzerInjectionPoint(8);
/\P{Decimal_Number}/mudsiy;
FuzzerInjectionPoint(9);
const v8 = /a\nb\bc/my;
FuzzerInjectionPoint(10);
let v9 = [f0,v8,v3,v8,v8];
FuzzerInjectionPoint(11);
v9 = v4;
FuzzerInjectionPoint(12);
v8[v2] |= v6;
FuzzerInjectionPoint(13);
const v10 = v3 && v6;
FuzzerInjectionPoint(14);
const v13 = 2 || v4;
FuzzerInjectionPoint(15);
Math.log2(v10);
FuzzerInjectionPoint(16);
Math.clz32(v4);
FuzzerInjectionPoint(17);
let v16 = v13 ** v10;
FuzzerInjectionPoint(18);
~v10;
FuzzerInjectionPoint(19);
++v16 >> v4;
FuzzerInjectionPoint(20);
[f0,Map,v5,v4,v3];
FuzzerInjectionPoint(21);
const v21 = [Map,v2];
FuzzerInjectionPoint(22);
new WeakMap();
FuzzerInjectionPoint(23);
const v26 = new Float64Array([-16148.591202416457,-51.9214568897313,960446.5914759454,-1000.0]);
FuzzerInjectionPoint(24);
v21.__proto__ = v26;
FuzzerInjectionPoint(25);
gc({ execution: "async", type: "major" });
FuzzerInjectionPoint(26);