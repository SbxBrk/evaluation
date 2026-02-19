
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C5 {

    static #a;

    static [8015] = 6;

}
FuzzerInjectionPoint(7);
class C7 extends C5 {

    set e(a9) {
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C7(8015, -9223372036854775807n, 8015, C5);
FuzzerInjectionPoint(12);
class C11 {

    set h(a13) {
FuzzerInjectionPoint(14);
        const v14 = a13.d;
FuzzerInjectionPoint(15);
        let {...v15} = a13;
FuzzerInjectionPoint(16);
        const v16 = {};
FuzzerInjectionPoint(17);
        const v17 = {};
FuzzerInjectionPoint(18);
        v17.f = v14;
FuzzerInjectionPoint(19);
        v17.g = "setMilliseconds";
FuzzerInjectionPoint(20);
        const v18 = {};
FuzzerInjectionPoint(21);
        const v19 = {};
FuzzerInjectionPoint(22);
    }

}
FuzzerInjectionPoint(24);
function f21() {
FuzzerInjectionPoint(25);
    for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(26);
        v22 ^ v22;
FuzzerInjectionPoint(27);
        v22 >>> v22;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    const v27 = { execution: "sync" };
FuzzerInjectionPoint(30);
    [512,37798,1484294510,-6300,-10,-536870912,-61478,2147483648];
FuzzerInjectionPoint(31);
    undefined ?? undefined;
FuzzerInjectionPoint(32);
    const v34 = new Uint8ClampedArray();
FuzzerInjectionPoint(33);
    const t32 = /[-123]/msgiy;
FuzzerInjectionPoint(34);
    t32[3724] >>>= 4;
FuzzerInjectionPoint(35);
    const v39 = new Int32Array(3069);
FuzzerInjectionPoint(36);
    for (let v40 = 0; v40 < 5; v40++) {
FuzzerInjectionPoint(37);
        const v41 = {};
FuzzerInjectionPoint(38);
        function f42() {
FuzzerInjectionPoint(39);
            return f42;
FuzzerInjectionPoint(40);
        }
FuzzerInjectionPoint(41);
        const v43 = v39[v40];
FuzzerInjectionPoint(42);
        v43 >> v43;
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    v34[0] = v34;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
f21();
FuzzerInjectionPoint(47);
f21();
FuzzerInjectionPoint(48);
function f49() {
FuzzerInjectionPoint(49);
    const t48 = "setMilliseconds";
FuzzerInjectionPoint(50);
    const t49 = t48();
FuzzerInjectionPoint(51);
    t49.byteOffset = 5;
FuzzerInjectionPoint(52);
    /\P{gc=Decimal_Number}abc|def|ghixabc?/mvsy.compile();
FuzzerInjectionPoint(53);
    return Date;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
%OptimizeMaglevOnNextCall(f21);
FuzzerInjectionPoint(56);
const v55 = f21();
FuzzerInjectionPoint(57);
v55 ?? v55;
FuzzerInjectionPoint(58);
[-2.220446049250313e-16,3.370178617236892,351.5120790226979];
FuzzerInjectionPoint(59);
([-Infinity,8.72776997471745e+307,3.0]).toLocaleString();
FuzzerInjectionPoint(60);
function f60() {
FuzzerInjectionPoint(61);
}