
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = new Uint16Array();
FuzzerInjectionPoint(3);
    const v4 = v3.byteOffset;
FuzzerInjectionPoint(4);
    const v7 = Array(122);
FuzzerInjectionPoint(5);
    v7[77] = -2147483649;
FuzzerInjectionPoint(6);
    v7.fill(v4);
FuzzerInjectionPoint(7);
    return JSON.stringify([3567,3567,v7,f1]);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);