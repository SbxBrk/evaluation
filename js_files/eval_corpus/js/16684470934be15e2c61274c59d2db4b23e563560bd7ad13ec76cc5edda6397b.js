
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
-Infinity;
FuzzerInjectionPoint(5);
const v5 = %WasmArray();
FuzzerInjectionPoint(6);
v5 ?? v5;
FuzzerInjectionPoint(7);
65537 - 65537;
FuzzerInjectionPoint(8);
function f11() {
FuzzerInjectionPoint(9);
    let v12 = -8n;
FuzzerInjectionPoint(10);
    const v13 = v12--;
FuzzerInjectionPoint(11);
    v13 / v13;
FuzzerInjectionPoint(12);
    function f15() {
FuzzerInjectionPoint(13);
        return v12;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    Int8Array[Symbol] = f15;
FuzzerInjectionPoint(16);
    let v17 = -163530867;
FuzzerInjectionPoint(17);
    v17++;
FuzzerInjectionPoint(18);
    function f19(a20) {
FuzzerInjectionPoint(19);
        return a20;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f19.b = f19;
FuzzerInjectionPoint(22);
    try {
FuzzerInjectionPoint(23);
        ("object")[1];
FuzzerInjectionPoint(24);
    } catch(e23) {
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    const v24 = -2.220446049250313e-16 & f19;
FuzzerInjectionPoint(27);
    v24 != v24;
FuzzerInjectionPoint(28);
    class C26 {

    }
FuzzerInjectionPoint(30);
    return v24;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f11();
FuzzerInjectionPoint(33);
f11();
FuzzerInjectionPoint(34);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(35);
f11();