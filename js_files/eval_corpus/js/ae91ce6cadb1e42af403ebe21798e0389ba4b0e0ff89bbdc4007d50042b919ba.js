
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(6);
        const v3 = f0--;
FuzzerInjectionPoint(7);
        v3 << v3;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
function f7() {
FuzzerInjectionPoint(14);
    const v10 = ({ a: -4294967295 }).a;
FuzzerInjectionPoint(15);
    v10 ^ v10;
FuzzerInjectionPoint(16);
    function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(17);
        a14 ?? a14;
FuzzerInjectionPoint(18);
        return a13 > a13;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    try { f12.call(-4294967295); } catch (e) {}
FuzzerInjectionPoint(21);
    f12(f12, f12());
FuzzerInjectionPoint(22);
    return v10 >> v10;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f7();
FuzzerInjectionPoint(25);
f7();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(27);
f7();
FuzzerInjectionPoint(28);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(29);
f1();
FuzzerInjectionPoint(30);