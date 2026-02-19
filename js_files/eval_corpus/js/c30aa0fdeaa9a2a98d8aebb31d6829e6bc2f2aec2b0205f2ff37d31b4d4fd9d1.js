
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 4294967296;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    const v7 = new Float64Array(5);
FuzzerInjectionPoint(6);
    v7.toString = f1;
FuzzerInjectionPoint(7);
    v7[3] = v7;
FuzzerInjectionPoint(8);
    new Int16Array(v7);
FuzzerInjectionPoint(9);
    return f2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = new Uint8Array(255);
FuzzerInjectionPoint(12);
v12.find(f2);
FuzzerInjectionPoint(13);