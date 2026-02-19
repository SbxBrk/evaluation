
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return f4;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f4();
FuzzerInjectionPoint(6);
    const v7 = new Int8Array();
FuzzerInjectionPoint(7);
    const v8 = { ...v7 };
FuzzerInjectionPoint(8);
    class C9 {

    }
FuzzerInjectionPoint(10);
    class C10 {

        123;

    }
FuzzerInjectionPoint(13);
    const v11 = [158.17404657856082,0.724769416194075,5.659637641498791e+307,-982.629048446726,-2.220446049250313e-16,0.6543737313535957,-812.7040718424516,-1e-15];
FuzzerInjectionPoint(14);
    const v12 = [NaN,-747906.1156211789,-3.0,-1000.0,-1000000000.0,7.7103676226193905,2.0,-1000000000.0];
FuzzerInjectionPoint(15);
    function F13() {
FuzzerInjectionPoint(16);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const v15 = new F13();
FuzzerInjectionPoint(19);
    const v17 = /(((\xed\xa0\x80))\x02\xed\xb0\x80)/mudsiy;
FuzzerInjectionPoint(20);
    for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(21);
        const v19 = v17.multiline;
FuzzerInjectionPoint(22);
        let v20;
FuzzerInjectionPoint(23);
        try { v20 = v12(); } catch (e) {}
FuzzerInjectionPoint(24);
        let v21;
FuzzerInjectionPoint(25);
        try { v21 = v20(v15, v19); } catch (e) {}
FuzzerInjectionPoint(26);
        v21 ?? v21;
FuzzerInjectionPoint(27);
        const v23 = ("toString")[v20];
FuzzerInjectionPoint(28);
        v23 ?? v23;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    for (let v25 = 0; v25 < 5; v25++) {
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    let v27;
FuzzerInjectionPoint(33);
    try {
FuzzerInjectionPoint(34);
    const t0 = "a";
FuzzerInjectionPoint(35);
    v27 = t0(v11, "a");
FuzzerInjectionPoint(36);
    } catch (e) {}
FuzzerInjectionPoint(37);
    const v28 = v27 ?? v27;
FuzzerInjectionPoint(38);
    v28 ?? v28;
FuzzerInjectionPoint(39);
    const v31 = new BigInt64Array("toString", v28, v27);
FuzzerInjectionPoint(40);
    v31.buffer;
FuzzerInjectionPoint(41);
    let v33 = 7;
FuzzerInjectionPoint(42);
    v33--;
FuzzerInjectionPoint(43);
    const v36 = new BigUint64Array(v28);
FuzzerInjectionPoint(44);
    const v37 = [v11,v12,v36];
FuzzerInjectionPoint(45);
    v37.pop();
FuzzerInjectionPoint(46);
    const v39 = [v37];
FuzzerInjectionPoint(47);
    class C40 {

    }
FuzzerInjectionPoint(49);
    class C42 extends WeakSet {

    }
FuzzerInjectionPoint(51);
    const v45 = {

        [v39](a44) {
FuzzerInjectionPoint(53);
        },

    };
FuzzerInjectionPoint(55);
    function f46() {
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
    class C47 extends f46 {

    }
FuzzerInjectionPoint(59);
    function f48() {
FuzzerInjectionPoint(60);
    }
FuzzerInjectionPoint(61);
    f48();
FuzzerInjectionPoint(62);
    function f50() {
FuzzerInjectionPoint(63);
        return f0;
FuzzerInjectionPoint(64);
    }
FuzzerInjectionPoint(65);
    function f51(a52, a53) {
FuzzerInjectionPoint(66);
    }
FuzzerInjectionPoint(67);
    f50.constructor = f51;
FuzzerInjectionPoint(68);
    try {
FuzzerInjectionPoint(69);
    } finally {
FuzzerInjectionPoint(70);
        class C54 {

        }
FuzzerInjectionPoint(72);
        const v55 = {};
FuzzerInjectionPoint(73);
        function f56(a57) {
FuzzerInjectionPoint(74);
            return a57;
FuzzerInjectionPoint(75);
        }
FuzzerInjectionPoint(76);
        function F58(a60, a61, a62, a63) {
FuzzerInjectionPoint(77);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(78);
        }
FuzzerInjectionPoint(79);
        const v64 = {};
FuzzerInjectionPoint(80);
    }
FuzzerInjectionPoint(81);
    return f0;
FuzzerInjectionPoint(82);
}
FuzzerInjectionPoint(83);
f0();
FuzzerInjectionPoint(84);
f0(f0, f0, f0);
FuzzerInjectionPoint(85);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(86);
f0();