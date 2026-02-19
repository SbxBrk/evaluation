
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        a2.arguments;
FuzzerInjectionPoint(4);
        return f1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v4 = new f1(f0);
FuzzerInjectionPoint(7);
    const v6 = v4.toLocaleString(v4, v4, f1).split;
FuzzerInjectionPoint(8);
    let v7;
FuzzerInjectionPoint(9);
    try { v7 = v6(); } catch (e) {}
FuzzerInjectionPoint(10);
    ("1073741823")[2].valueOf(v6, f0, v7);
FuzzerInjectionPoint(11);
    return v7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);