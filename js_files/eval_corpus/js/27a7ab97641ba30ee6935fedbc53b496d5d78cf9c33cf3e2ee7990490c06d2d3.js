
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new Uint16Array(Uint16Array);
FuzzerInjectionPoint(3);
    const v3 = v2.byteOffset;
FuzzerInjectionPoint(4);
    const v6 = Array(122);
FuzzerInjectionPoint(5);
    v6.fill(v3);
FuzzerInjectionPoint(6);
    JSON.stringify([3567,3567,v6,f0]);
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);