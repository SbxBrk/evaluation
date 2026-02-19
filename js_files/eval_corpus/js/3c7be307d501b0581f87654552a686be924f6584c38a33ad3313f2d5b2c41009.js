
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });
FuzzerInjectionPoint(2);
const v6 = new Uint16Array(v4);
FuzzerInjectionPoint(3);
function f7(a8, a9) {
FuzzerInjectionPoint(4);
    return 2018;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v6.valueOf = f7;
FuzzerInjectionPoint(7);
v6[984] = v6;
FuzzerInjectionPoint(8);