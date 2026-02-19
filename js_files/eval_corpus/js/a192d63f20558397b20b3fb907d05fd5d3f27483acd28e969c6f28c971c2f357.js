
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        Int32Array[constructor] = f2;
FuzzerInjectionPoint(4);
        return constructor;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f6(a7) {
FuzzerInjectionPoint(7);
        return { ...a7, __proto__: a7 };
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f6(f6(null));
FuzzerInjectionPoint(10);
    return null;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
function f12(a13, a14) {
FuzzerInjectionPoint(14);
    const v17 = new Uint8ClampedArray(536870888);
FuzzerInjectionPoint(15);
    return v17;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new Promise(f12);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);