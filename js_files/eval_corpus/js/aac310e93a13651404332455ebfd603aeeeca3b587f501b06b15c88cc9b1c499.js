
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
const t0 = -1700331267;
FuzzerInjectionPoint(3);
t0();
FuzzerInjectionPoint(4);
} catch (e) {}
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    const v6 = a4?.toString;
FuzzerInjectionPoint(7);
    try { v6(); } catch (e) {}
FuzzerInjectionPoint(8);
    eval();
FuzzerInjectionPoint(9);
    const v11 = new Int8Array(a5);
FuzzerInjectionPoint(10);
    v11 == a5;
FuzzerInjectionPoint(11);
    try { Array.toString(); } catch (e) {}
FuzzerInjectionPoint(12);
    const v15 = Array();
FuzzerInjectionPoint(13);
    const v18 = {

        __proto__: v15,

        set e(a17) {
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    try { v18.reduce(-1700331267, f3); } catch (e) {}
FuzzerInjectionPoint(19);
    return 1024;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
class C20 {

}
FuzzerInjectionPoint(23);
f3(C20);
FuzzerInjectionPoint(24);
f3();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(26);
f3();