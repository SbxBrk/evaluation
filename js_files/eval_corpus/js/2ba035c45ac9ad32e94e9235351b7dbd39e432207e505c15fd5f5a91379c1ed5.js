
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v4 = new Uint32Array(151);
FuzzerInjectionPoint(3);
    const v5 = v4[127];
FuzzerInjectionPoint(4);
    const v6 = v4.values();
FuzzerInjectionPoint(5);
    const v8 = new Float64Array();
FuzzerInjectionPoint(6);
    let v9 = 257;
FuzzerInjectionPoint(7);
    v9++;
FuzzerInjectionPoint(8);
    const v12 = 536870889n + 536870889n;
FuzzerInjectionPoint(9);
    function F13(a15, a16, a17) {
FuzzerInjectionPoint(10);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
        a17(Uint32Array, v12, v9, a17, v8);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    try { F13(Uint32Array, "n", v5); } catch (e) {}
FuzzerInjectionPoint(14);
    const v20 = v6.next;
FuzzerInjectionPoint(15);
    try { v20(); } catch (e) {}
FuzzerInjectionPoint(16);
    return v8;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(21);
f2();
FuzzerInjectionPoint(22);