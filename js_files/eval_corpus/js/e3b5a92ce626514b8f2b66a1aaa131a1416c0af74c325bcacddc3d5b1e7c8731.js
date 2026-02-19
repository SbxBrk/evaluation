
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [512,-256,64,-60400,1438563665,1];
FuzzerInjectionPoint(2);
const v3 = new BigInt64Array();
FuzzerInjectionPoint(3);
let v4;
FuzzerInjectionPoint(4);
try { v4 = v3.copyWithin(v3, v3, v3); } catch (e) {}
FuzzerInjectionPoint(5);
const v7 = new Float64Array(2);
FuzzerInjectionPoint(6);
const v8 = [10,50613,8,-338614628,-983503061,-4,-171616115,536870888,-8,32385];
FuzzerInjectionPoint(7);
function f12() {
FuzzerInjectionPoint(8);
    return v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f14(a15, a16, a17) {
FuzzerInjectionPoint(11);
    const v18 = a15 + a15;
FuzzerInjectionPoint(12);
    const v19 = a16 ?? a16;
FuzzerInjectionPoint(13);
    const t11 = true;
FuzzerInjectionPoint(14);
    t11.length = 559;
FuzzerInjectionPoint(15);
    function f21(a22, a23, a24) {
FuzzerInjectionPoint(16);
        const v25 = a23?.constructor;
FuzzerInjectionPoint(17);
        const v28 = [-1.709460859471398e+308,1.211206428429349e+308,885.3255718642954,-1.0,-1.2186508493840346e+308,2.0,102.08622134760503,-884.2710109762181,-1000.0,4.0];
FuzzerInjectionPoint(18);
        v28.roundingIncrement = 1000;
FuzzerInjectionPoint(19);
        v28.minimumFractionDigits = 8;
FuzzerInjectionPoint(20);
        const t19 = constructor(8, 8, constructor, constructor).Intl.PluralRules;
FuzzerInjectionPoint(21);
        const v33 = new t19();
FuzzerInjectionPoint(22);
        const v34 = v33.resolvedOptions(constructor, v33, v25);
FuzzerInjectionPoint(23);
        try { v25(a17, v18, v18, v34, v0); } catch (e) {}
FuzzerInjectionPoint(24);
        try { a23(v18); } catch (e) {}
FuzzerInjectionPoint(25);
        const v37 = a22.flat();
FuzzerInjectionPoint(26);
        v37.concat(v37, 2, Float64Array, BigInt64Array);
FuzzerInjectionPoint(27);
        const v39 = a23.toString();
FuzzerInjectionPoint(28);
        try { v39(); } catch (e) {}
FuzzerInjectionPoint(29);
        try { v39.charCodeAt(v4); } catch (e) {}
FuzzerInjectionPoint(30);
        const v42 = {};
FuzzerInjectionPoint(31);
        try { v42.is(v0, v18); } catch (e) {}
FuzzerInjectionPoint(32);
        return a23;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    try { f21(); } catch (e) {}
FuzzerInjectionPoint(35);
    const v45 = f21(v8, v19);
FuzzerInjectionPoint(36);
    try { v45.filter(); } catch (e) {}
FuzzerInjectionPoint(37);
    const v47 = a16 ?? a16;
FuzzerInjectionPoint(38);
    v47[1] = v47;
FuzzerInjectionPoint(39);
    const v48 = v47 ?? v47;
FuzzerInjectionPoint(40);
    const v49 = v47 ?? v47;
FuzzerInjectionPoint(41);
    v49[0];
FuzzerInjectionPoint(42);
    let v51;
FuzzerInjectionPoint(43);
    try { v51 = v49.find(v49, v48, true, a16, v49); } catch (e) {}
FuzzerInjectionPoint(44);
    const v52 = a16 ?? a16;
FuzzerInjectionPoint(45);
    const t44 = "test";
FuzzerInjectionPoint(46);
    t44[1073741824] = v52;
FuzzerInjectionPoint(47);
    try {
FuzzerInjectionPoint(48);
        f12.m(v45, v0, v47, v48, v51);
FuzzerInjectionPoint(49);
    } catch(e54) {
FuzzerInjectionPoint(50);
        const v55 = e54?.constructor;
FuzzerInjectionPoint(51);
        try { v55.captureStackTrace(v51, v48); } catch (e) {}
FuzzerInjectionPoint(52);
        v55(v48);
FuzzerInjectionPoint(53);
    }
FuzzerInjectionPoint(54);
    try { v52(v52); } catch (e) {}
FuzzerInjectionPoint(55);
    function f59(a60, a61, a62) {
FuzzerInjectionPoint(56);
        function f63(a64, a65, a66) {
FuzzerInjectionPoint(57);
            return f63;
FuzzerInjectionPoint(58);
        }
FuzzerInjectionPoint(59);
        f63(v51, a62, f63);
FuzzerInjectionPoint(60);
        return a60;
FuzzerInjectionPoint(61);
    }
FuzzerInjectionPoint(62);
    f59();
FuzzerInjectionPoint(63);
    f59();
FuzzerInjectionPoint(64);
    const v70 = v52 ?? v52;
FuzzerInjectionPoint(65);
    v70[0];
FuzzerInjectionPoint(66);
    v70[1];
FuzzerInjectionPoint(67);
    let v73;
FuzzerInjectionPoint(68);
    try { v73 = v70.bind(v8, true, v4); } catch (e) {}
FuzzerInjectionPoint(69);
    try { new v52(v47, a16); } catch (e) {}
FuzzerInjectionPoint(70);
    (v52 ?? v52)[1];
FuzzerInjectionPoint(71);
    return v73;
FuzzerInjectionPoint(72);
}
FuzzerInjectionPoint(73);
f14(0, v7);
FuzzerInjectionPoint(74);
f14(512, BigUint64Array);
FuzzerInjectionPoint(75);
%OptimizeFunctionOnNextCall(f14);
FuzzerInjectionPoint(76);
f14(559, BigUint64Array);
FuzzerInjectionPoint(77);