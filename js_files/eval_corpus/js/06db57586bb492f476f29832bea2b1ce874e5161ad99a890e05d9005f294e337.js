
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array();
FuzzerInjectionPoint(2);
let v3;
FuzzerInjectionPoint(3);
try { v3 = v2.copyWithin(); } catch (e) {}
FuzzerInjectionPoint(4);
const v6 = new Float64Array(2);
FuzzerInjectionPoint(5);
const v7 = [10,50613,8,-338614628,-983503061,-4,-171616115,536870888,-8,32385];
FuzzerInjectionPoint(6);
function f12() {
FuzzerInjectionPoint(7);
    return v3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f14(a15, a16, a17) {
FuzzerInjectionPoint(10);
    const v18 = a15 + a15;
FuzzerInjectionPoint(11);
    const v19 = a16 ?? a16;
FuzzerInjectionPoint(12);
    const t11 = true;
FuzzerInjectionPoint(13);
    t11.length = 559;
FuzzerInjectionPoint(14);
    function f21(a22, a23, a24) {
FuzzerInjectionPoint(15);
        a22.push(a22);
FuzzerInjectionPoint(16);
        const v26 = a23?.findLastIndex;
FuzzerInjectionPoint(17);
        try { v26(v18); } catch (e) {}
FuzzerInjectionPoint(18);
        const v28 = a22.flat();
FuzzerInjectionPoint(19);
        const v29 = a23.toString();
FuzzerInjectionPoint(20);
        try { v29.charCodeAt(v3); } catch (e) {}
FuzzerInjectionPoint(21);
        const v31 = {};
FuzzerInjectionPoint(22);
        v31.f = v31;
FuzzerInjectionPoint(23);
        v31.constructor;
FuzzerInjectionPoint(24);
        return v28;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f21.arguments = f21;
FuzzerInjectionPoint(27);
    f21(v7, v19);
FuzzerInjectionPoint(28);
    const v34 = a16 ?? a16;
FuzzerInjectionPoint(29);
    v34[1] = v34;
FuzzerInjectionPoint(30);
    const v35 = v34 ?? v34;
FuzzerInjectionPoint(31);
    const v36 = v34 ?? v34;
FuzzerInjectionPoint(32);
    try { v36.find(v36, v35, true, a16, v36); } catch (e) {}
FuzzerInjectionPoint(33);
    const v38 = a16 ?? a16;
FuzzerInjectionPoint(34);
    const v39 = v38?.__lookupGetter__;
FuzzerInjectionPoint(35);
    const t34 = "test";
FuzzerInjectionPoint(36);
    t34[1073741824] = v39;
FuzzerInjectionPoint(37);
    try {
FuzzerInjectionPoint(38);
        f12.m(a17, BigInt64Array, v6, a15, 512);
FuzzerInjectionPoint(39);
    } catch(e41) {
FuzzerInjectionPoint(40);
        const t39 = e41?.constructor;
FuzzerInjectionPoint(41);
        t39(v35);
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    try { v39(v38); } catch (e) {}
FuzzerInjectionPoint(44);
    const v45 = v38 ?? v38;
FuzzerInjectionPoint(45);
    v45[1];
FuzzerInjectionPoint(46);
    try { v45.bind(); } catch (e) {}
FuzzerInjectionPoint(47);
    const v48 = v38 ?? v38;
FuzzerInjectionPoint(48);
    try { new v48(v34, a16, v7); } catch (e) {}
FuzzerInjectionPoint(49);
    (v38 ?? v38)[1];
FuzzerInjectionPoint(50);
    const v52 = a16 ?? a16;
FuzzerInjectionPoint(51);
    v52.g = v52;
FuzzerInjectionPoint(52);
    const v53 = new Float32Array();
FuzzerInjectionPoint(53);
    v53.includes(v53, a16);
FuzzerInjectionPoint(54);
    const v55 = v52 ?? v52;
FuzzerInjectionPoint(55);
    try { v55.filter(v39, BigInt64Array, v34); } catch (e) {}
FuzzerInjectionPoint(56);
    (v52 ?? v52)?.c;
FuzzerInjectionPoint(57);
    const v59 = v52 ?? v52;
FuzzerInjectionPoint(58);
    (v59 ?? v59)[0];
FuzzerInjectionPoint(59);
    try { v38(v55, v19); } catch (e) {}
FuzzerInjectionPoint(60);
    return v3;
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
f14(0, v6);
FuzzerInjectionPoint(63);
f14(512, BigUint64Array);
FuzzerInjectionPoint(64);
%OptimizeFunctionOnNextCall(f14);
FuzzerInjectionPoint(65);
f14(559, BigUint64Array);
FuzzerInjectionPoint(66);