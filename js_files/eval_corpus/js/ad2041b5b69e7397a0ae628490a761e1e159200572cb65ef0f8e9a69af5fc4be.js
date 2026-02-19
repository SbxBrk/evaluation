
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    class C2 {

        toString(a4, a5, a6) {
FuzzerInjectionPoint(4);
        }

    }
FuzzerInjectionPoint(6);
    const v10 = new Uint32Array(3127);
FuzzerInjectionPoint(7);
    function f12() {
FuzzerInjectionPoint(8);
        return v10;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    try {
FuzzerInjectionPoint(11);
    const t0 = "a";
FuzzerInjectionPoint(12);
    t0(false);
FuzzerInjectionPoint(13);
    } catch (e) {}
FuzzerInjectionPoint(14);
    let v16 = undefined;
FuzzerInjectionPoint(15);
    const v17 = f12();
FuzzerInjectionPoint(16);
    "copyWithin" - -25511625;
FuzzerInjectionPoint(17);
    [v16,f12,...BigInt64Array] = v17;
FuzzerInjectionPoint(18);
    const v21 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(19);
    for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(20);
        let v24 = 2147483647;
FuzzerInjectionPoint(21);
        const v27 = 3.002384336687914 && 52305;
FuzzerInjectionPoint(22);
        v27 + v27;
FuzzerInjectionPoint(23);
        const v29 = v24--;
FuzzerInjectionPoint(24);
        v29 & v29;
FuzzerInjectionPoint(25);
        v21[v22];
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    function f32(a33) {
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    f32.caller;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f1();
FuzzerInjectionPoint(32);
f1();
FuzzerInjectionPoint(33);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(34);
f1();