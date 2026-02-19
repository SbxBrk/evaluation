
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    function F2() {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v4 = new F2();
FuzzerInjectionPoint(8);
    const v6 = v4.__proto__;
FuzzerInjectionPoint(9);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(10);
        try { v6(v6, v7, F2, v7, v7); } catch (e) {}
FuzzerInjectionPoint(11);
        const t10 = "toString";
FuzzerInjectionPoint(12);
        t10.length = v7;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return "toString";
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);