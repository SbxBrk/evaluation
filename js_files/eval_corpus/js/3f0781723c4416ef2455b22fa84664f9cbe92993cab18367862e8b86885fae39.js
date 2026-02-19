
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 214;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = {};
FuzzerInjectionPoint(4);
    function f3() {
FuzzerInjectionPoint(5);
        return f3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f4() {
FuzzerInjectionPoint(8);
        return f3;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v6 = new BigUint64Array(v2, v0, v0);
FuzzerInjectionPoint(11);
    const v8 = new BigInt64Array(v6);
FuzzerInjectionPoint(12);
    const v9 = {};
FuzzerInjectionPoint(13);
    class C10 {

    }
FuzzerInjectionPoint(15);
    let v11 = 9;
FuzzerInjectionPoint(16);
    v11 <<= 6232;
FuzzerInjectionPoint(17);
    const v13 = new BigUint64Array(v8, v0);
FuzzerInjectionPoint(18);
    const v15 = Array.from(v13);
FuzzerInjectionPoint(19);
    let v16;
FuzzerInjectionPoint(20);
    try { v16 = v15.getUTCMilliseconds(); } catch (e) {}
FuzzerInjectionPoint(21);
    eval(v16);
FuzzerInjectionPoint(22);
    class C19 {

    }
FuzzerInjectionPoint(24);
    const v20 = {};
FuzzerInjectionPoint(25);
    return v0--;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f1();
FuzzerInjectionPoint(28);
f1();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(30);
f1();