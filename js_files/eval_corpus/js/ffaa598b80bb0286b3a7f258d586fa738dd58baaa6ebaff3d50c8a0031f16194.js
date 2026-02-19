
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f4(a5) {
FuzzerInjectionPoint(6);
        const v6 = { __proto__: f1, b: a5 };
FuzzerInjectionPoint(7);
        let v7;
FuzzerInjectionPoint(8);
        try { v7 = v6.toString(f1, Infinity, a5); } catch (e) {}
FuzzerInjectionPoint(9);
        return v7;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f4(0.0);
FuzzerInjectionPoint(12);
    f4(Infinity);
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);