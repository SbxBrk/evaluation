
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = { a: -4294967295 };
FuzzerInjectionPoint(3);
    const v3 = v2.a;
FuzzerInjectionPoint(4);
    let v4 = "function";
FuzzerInjectionPoint(5);
    const v5 = v4.slice(v3, -4294967295);
FuzzerInjectionPoint(6);
    const v6 = v5?.trimRight;
FuzzerInjectionPoint(7);
    try { v6(f0, v6, v6, v5); } catch (e) {}
FuzzerInjectionPoint(8);
    v6.name;
FuzzerInjectionPoint(9);
    try { new v6(); } catch (e) {}
FuzzerInjectionPoint(10);
    ("xvnXh").small()[19];
FuzzerInjectionPoint(11);
    0.5926063614698958 > 0.5926063614698958;
FuzzerInjectionPoint(12);
    -(v4--);
FuzzerInjectionPoint(13);
    const v17 = v2.a;
FuzzerInjectionPoint(14);
    const v18 = v17 & v17;
FuzzerInjectionPoint(15);
    v18 - v18;
FuzzerInjectionPoint(16);
    return v6;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);