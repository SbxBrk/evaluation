
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    class C2 {

        toString(a4, a5, a6) {
FuzzerInjectionPoint(5);
        }

    }
FuzzerInjectionPoint(7);
    const v9 = new Uint32Array(3127);
FuzzerInjectionPoint(8);
    function f11() {
FuzzerInjectionPoint(9);
        return v9;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v13 = new Int32Array(Uint32Array);
FuzzerInjectionPoint(12);
    v13.lastIndexOf();
FuzzerInjectionPoint(13);
    const v17 = new Uint8ClampedArray(6);
FuzzerInjectionPoint(14);
    v17.reverse();
FuzzerInjectionPoint(15);
    try {
FuzzerInjectionPoint(16);
    const t0 = "a";
FuzzerInjectionPoint(17);
    t0(false);
FuzzerInjectionPoint(18);
    } catch (e) {}
FuzzerInjectionPoint(19);
    let v22 = undefined;
FuzzerInjectionPoint(20);
    const v23 = f11();
FuzzerInjectionPoint(21);
    "copyWithin" - -25511625;
FuzzerInjectionPoint(22);
    [v22,f11,...BigInt64Array] = v23;
FuzzerInjectionPoint(23);
    const v27 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(24);
    for (let v28 = 0; v28 < 5; v28++) {
FuzzerInjectionPoint(25);
        let v29 = 2147483647;
FuzzerInjectionPoint(26);
        const v34 = new Float32Array(127);
FuzzerInjectionPoint(27);
        class C35 {

        }
FuzzerInjectionPoint(29);
        try { C35.apply(C35, v34); } catch (e) {}
FuzzerInjectionPoint(30);
        const v37 = 3.002384336687914 && 52305;
FuzzerInjectionPoint(31);
        v37 + v37;
FuzzerInjectionPoint(32);
        const v39 = v29--;
FuzzerInjectionPoint(33);
        function f40() {
FuzzerInjectionPoint(34);
            const v41 = {};
FuzzerInjectionPoint(35);
        }
FuzzerInjectionPoint(36);
        const v42 = f40();
FuzzerInjectionPoint(37);
        function f43(a44, a45) {
FuzzerInjectionPoint(38);
            v42();
FuzzerInjectionPoint(39);
        }
FuzzerInjectionPoint(40);
        v39 & v39;
FuzzerInjectionPoint(41);
        v27[v28];
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    function f49(a50) {
FuzzerInjectionPoint(44);
        return v0;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    f49.caller;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f1();
FuzzerInjectionPoint(49);
f1();
FuzzerInjectionPoint(50);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(51);
f1();