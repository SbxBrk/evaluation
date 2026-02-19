
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(2);
const v6 = new Uint32Array(v4);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    return 1073741825;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v6.valueOf = f7;
FuzzerInjectionPoint(7);
v6[50] = v6;
FuzzerInjectionPoint(8);