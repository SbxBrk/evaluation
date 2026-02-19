
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v6 = { execution: "async", type: "minor" };
FuzzerInjectionPoint(3);
    for (let i8 = 0; i8 < 10; i8++) {
FuzzerInjectionPoint(4);
        v6[3] = i8;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    gc(v6);
FuzzerInjectionPoint(7);
    const v15 = {};
FuzzerInjectionPoint(8);
    v15.e = v15;
FuzzerInjectionPoint(9);
    const v17 = Array();
FuzzerInjectionPoint(10);
    const v19 = ({ __proto__: v17 }).concat();
FuzzerInjectionPoint(11);
    const t10 = Array(5);
FuzzerInjectionPoint(12);
    t10.length %= ("boolean").length;
FuzzerInjectionPoint(13);
    const v24 = v19?.__defineSetter__;
FuzzerInjectionPoint(14);
    try { new v24(v19, f0); } catch (e) {}
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v27 = gc();
FuzzerInjectionPoint(17);
f0(v27, f0);
FuzzerInjectionPoint(18);
const v29 = f0(v27);
FuzzerInjectionPoint(19);
f0(v29, v29);
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);