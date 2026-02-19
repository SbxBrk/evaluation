
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = {};
FuzzerInjectionPoint(3);
    v3.getOwnPropertyDescriptor = 9;
FuzzerInjectionPoint(4);
    const v5 = new Proxy(BigUint64Array, v3);
FuzzerInjectionPoint(5);
    const v6 = {};
FuzzerInjectionPoint(6);
    function f7(a8, a9) {
FuzzerInjectionPoint(7);
        return a8;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    v6.get = f7;
FuzzerInjectionPoint(10);
    const v10 = new Proxy(v5, v6);
FuzzerInjectionPoint(11);
    let v11;
FuzzerInjectionPoint(12);
    try { v11 = v10.toString(); } catch (e) {}
FuzzerInjectionPoint(13);
    return v11;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);