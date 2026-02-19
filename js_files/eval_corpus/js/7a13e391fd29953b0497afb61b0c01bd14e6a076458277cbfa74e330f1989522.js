
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2;
FuzzerInjectionPoint(3);
    try { v2 = ("race").codePointAt(f0); } catch (e) {}
FuzzerInjectionPoint(4);
    return v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f3(a4) {
FuzzerInjectionPoint(7);
    const v5 = [-4096,4294967296];
FuzzerInjectionPoint(8);
    function f6() {
FuzzerInjectionPoint(9);
        return f0;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    v5[Symbol.toPrimitive] = f6;
FuzzerInjectionPoint(12);
    v5[1] = v5;
FuzzerInjectionPoint(13);
    new Uint16Array(v5);
FuzzerInjectionPoint(14);
    return Uint16Array;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0.toString = f3;
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);