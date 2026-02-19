
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array();
FuzzerInjectionPoint(2);
let v3;
FuzzerInjectionPoint(3);
try { v3 = v2.copyWithin(); } catch (e) {}
FuzzerInjectionPoint(4);
const v5 = [10,50613,8,-338614628,-983503061,-4,-171616115,536870888,-8,32385];
FuzzerInjectionPoint(5);
function f10() {
FuzzerInjectionPoint(6);
    return 0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(9);
    const v16 = a13 + a13;
FuzzerInjectionPoint(10);
    const v17 = a14 ?? a14;
FuzzerInjectionPoint(11);
    const t10 = true;
FuzzerInjectionPoint(12);
    t10.length = 559;
FuzzerInjectionPoint(13);
    function f19(a20, a21, a22) {
FuzzerInjectionPoint(14);
        a20.push(a20);
FuzzerInjectionPoint(15);
        const v24 = a15?.findLastIndex;
FuzzerInjectionPoint(16);
        let v25;
FuzzerInjectionPoint(17);
        try { v25 = v24(v16); } catch (e) {}
FuzzerInjectionPoint(18);
        a20.flat(BigUint64Array, v25);
FuzzerInjectionPoint(19);
        const v27 = a21.toString();
FuzzerInjectionPoint(20);
        try { v27.charCodeAt(v3); } catch (e) {}
FuzzerInjectionPoint(21);
        const v29 = {};
FuzzerInjectionPoint(22);
        v29.f = v29;
FuzzerInjectionPoint(23);
        v29.constructor;
FuzzerInjectionPoint(24);
        return f10;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f19.arguments = f19;
FuzzerInjectionPoint(27);
    const v31 = f19(v5, v17);
FuzzerInjectionPoint(28);
    const v32 = a14 ?? a14;
FuzzerInjectionPoint(29);
    v32[1] = v32;
FuzzerInjectionPoint(30);
    const v33 = v32 ?? v32;
FuzzerInjectionPoint(31);
    const v34 = v32 ?? v32;
FuzzerInjectionPoint(32);
    try { v34.find(v34, v33, true, a14, v34); } catch (e) {}
FuzzerInjectionPoint(33);
    const v36 = a14 ?? a14;
FuzzerInjectionPoint(34);
    const v37 = v36?.__lookupGetter__;
FuzzerInjectionPoint(35);
    const t34 = "test";
FuzzerInjectionPoint(36);
    t34[1073741824] = v37;
FuzzerInjectionPoint(37);
    try {
FuzzerInjectionPoint(38);
        f10.m(v33, v37);
FuzzerInjectionPoint(39);
    } catch(e39) {
FuzzerInjectionPoint(40);
        const t39 = e39?.constructor;
FuzzerInjectionPoint(41);
        t39(v33);
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    try { v37(v36); } catch (e) {}
FuzzerInjectionPoint(44);
    const v43 = v36 ?? v36;
FuzzerInjectionPoint(45);
    v43[1];
FuzzerInjectionPoint(46);
    v43.bind();
FuzzerInjectionPoint(47);
    const v46 = v36 ?? v36;
FuzzerInjectionPoint(48);
    try { new v46(v32, a14); } catch (e) {}
FuzzerInjectionPoint(49);
    (v36 ?? v36)[1];
FuzzerInjectionPoint(50);
    const v50 = a14 ?? a14;
FuzzerInjectionPoint(51);
    v50.g = v50;
FuzzerInjectionPoint(52);
    const v51 = new Float32Array("test", 2);
FuzzerInjectionPoint(53);
    v51.includes(v51, a14);
FuzzerInjectionPoint(54);
    const v53 = v50 ?? v50;
FuzzerInjectionPoint(55);
    try { v53.filter(v37, BigInt64Array, v32); } catch (e) {}
FuzzerInjectionPoint(56);
    (v50 ?? v50)?.c;
FuzzerInjectionPoint(57);
    const v57 = v50 ?? v50;
FuzzerInjectionPoint(58);
    v57 ?? BigInt64Array;
FuzzerInjectionPoint(59);
    v57 >> v37;
FuzzerInjectionPoint(60);
    v51[v31] &&= 2;
FuzzerInjectionPoint(61);
    ("test").endsWith(v36);
FuzzerInjectionPoint(62);
    try { v36(v53, v17); } catch (e) {}
FuzzerInjectionPoint(63);
    return v33;
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
f12(0, f10);
FuzzerInjectionPoint(66);
f12(512, BigUint64Array);
FuzzerInjectionPoint(67);
%OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(68);
f12(559, BigUint64Array);
FuzzerInjectionPoint(69);