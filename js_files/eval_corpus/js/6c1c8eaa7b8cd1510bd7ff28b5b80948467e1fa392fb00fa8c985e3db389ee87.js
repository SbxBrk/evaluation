
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
    } catch(e4) {
FuzzerInjectionPoint(4);
    } finally {
FuzzerInjectionPoint(5);
        try {
FuzzerInjectionPoint(6);
        const t0 = "MIN_VALUE";
FuzzerInjectionPoint(7);
        t0();
FuzzerInjectionPoint(8);
        } catch (e) {}
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    function f7() {
FuzzerInjectionPoint(11);
        let v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(12);
        for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(13);
            v8[v9];
FuzzerInjectionPoint(14);
            v8++;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        function f12(a13) {
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        try { new Symbol(f12); } catch (e) {}
FuzzerInjectionPoint(19);
        const v17 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(20);
        v17[0] = v17;
FuzzerInjectionPoint(21);
        return "MIN_VALUE";
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f7();
FuzzerInjectionPoint(24);
    f7();
FuzzerInjectionPoint(25);
    f7();
FuzzerInjectionPoint(26);
    function f21(a22) {
FuzzerInjectionPoint(27);
        const v25 = [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(28);
        function f26(a27) {
FuzzerInjectionPoint(29);
            "message" in "d";
FuzzerInjectionPoint(30);
            return [-10,10,-2147483649,127,60744,38882,31280,-23071,255];
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
        v25.constructor = f26;
FuzzerInjectionPoint(33);
        const v30 = v25.constructor;
FuzzerInjectionPoint(34);
        let v31;
FuzzerInjectionPoint(35);
        try { v31 = v30(); } catch (e) {}
FuzzerInjectionPoint(36);
        return v31;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    f21(Uint8Array);
FuzzerInjectionPoint(39);
    const v36 = new BigUint64Array();
FuzzerInjectionPoint(40);
    const v37 = new Uint8Array(2098, 2098, 1820);
FuzzerInjectionPoint(41);
    let v38 = 11n;
FuzzerInjectionPoint(42);
    function f39(a40) {
FuzzerInjectionPoint(43);
        const v44 = {

            65537: v36,

            [2098](a42) {
FuzzerInjectionPoint(46);
                v37.slice();
FuzzerInjectionPoint(47);
            },

        };
FuzzerInjectionPoint(49);
        v38 = a40;
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
    Array(1820);
FuzzerInjectionPoint(52);
    for (let v46 = 0; v46 < 5; v46++) {
FuzzerInjectionPoint(53);
    }
FuzzerInjectionPoint(54);
    return f1;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
f1();
FuzzerInjectionPoint(57);
f1();
FuzzerInjectionPoint(58);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(59);
f1();