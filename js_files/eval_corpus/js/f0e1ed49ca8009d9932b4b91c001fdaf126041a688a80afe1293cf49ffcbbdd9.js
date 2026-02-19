
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    async function* f2(a3, a4) {
FuzzerInjectionPoint(3);
        return a3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f19() {
FuzzerInjectionPoint(8);
    const v22 = new Int8Array(5);
FuzzerInjectionPoint(9);
    v22[3];
FuzzerInjectionPoint(10);
    let v24 = -4294967295;
FuzzerInjectionPoint(11);
    const v25 = v24--;
FuzzerInjectionPoint(12);
    function f27(a28) {
FuzzerInjectionPoint(13);
        v25[65536] = BigUint64Array;
FuzzerInjectionPoint(14);
        return BigUint64Array;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const v30 = ("minor")[4];
FuzzerInjectionPoint(17);
    return v30.codePointAt(v30);
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f19();
FuzzerInjectionPoint(20);
f19();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f19);
FuzzerInjectionPoint(22);
f19();
FuzzerInjectionPoint(23);