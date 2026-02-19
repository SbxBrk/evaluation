
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f3(a4, a5) {
FuzzerInjectionPoint(4);
        return a2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
        a9 ?? a9;
FuzzerInjectionPoint(8);
        a7 ?? a7;
FuzzerInjectionPoint(9);
        const v12 = a9 ?? a9;
FuzzerInjectionPoint(10);
        v12 ?? v12;
FuzzerInjectionPoint(11);
        const v14 = a8 ?? a8;
FuzzerInjectionPoint(12);
        v14 ?? v14;
FuzzerInjectionPoint(13);
        const v17 = Array();
FuzzerInjectionPoint(14);
        v17.toString();
FuzzerInjectionPoint(15);
        try { v17.find(f3); } catch (e) {}
FuzzerInjectionPoint(16);
        let v21 = 103 >>> 103;
FuzzerInjectionPoint(17);
        Float64Array.__proto__ = Uint32Array;
FuzzerInjectionPoint(18);
        v21++;
FuzzerInjectionPoint(19);
        const v25 = Array.map;
FuzzerInjectionPoint(20);
        try { v25(); } catch (e) {}
FuzzerInjectionPoint(21);
        return Float64Array;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f6(this, a2, a2);
FuzzerInjectionPoint(24);
    f6(F0, F0, f3);
FuzzerInjectionPoint(25);
    %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(26);
    f6();
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
new F0();
FuzzerInjectionPoint(29);