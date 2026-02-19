
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = /Aa+b/mdvsiy;
FuzzerInjectionPoint(2);
const v1 = /9/vsi;
FuzzerInjectionPoint(3);
const v2 = [-63116.17923090875,-1000000000000.0,0.5655887800546743,0.4599083451992807,-2.2250738585072014e-308];
FuzzerInjectionPoint(4);
const v3 = [-3.0,0.13384178240396227];
FuzzerInjectionPoint(5);
const v4 = /a(?!bbb|bb)c/mdy;
FuzzerInjectionPoint(6);
const v5 = /[J[x]Pa+foo[z]*XG]/mvs;
FuzzerInjectionPoint(7);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
    return a8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f6(v5);
FuzzerInjectionPoint(11);
let v11 = f6(v1, v3, v2);
FuzzerInjectionPoint(12);
const v12 = /a*?/mudsgiy;
FuzzerInjectionPoint(13);
v4 >>> Int32Array;
FuzzerInjectionPoint(14);
function f16() {
FuzzerInjectionPoint(15);
    v11 = v0;
FuzzerInjectionPoint(16);
    v0 = BigUint64Array;
FuzzerInjectionPoint(17);
    return { [v10]: v12 };
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f16();
FuzzerInjectionPoint(20);
f16();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(22);
f16();
FuzzerInjectionPoint(23);