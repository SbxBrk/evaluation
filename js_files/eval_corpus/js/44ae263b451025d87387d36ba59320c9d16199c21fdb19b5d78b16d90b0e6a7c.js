
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = -41383, i3 = 10; i3; i3--) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v11 = new SharedArrayBuffer(512);
FuzzerInjectionPoint(4);
const v13 = new Int16Array(v11);
FuzzerInjectionPoint(5);
function f14(a15) {
FuzzerInjectionPoint(6);
    return delete a15?.h;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v13.valueOf = f14;
FuzzerInjectionPoint(9);
v13[246] = v13;
FuzzerInjectionPoint(10);
v13.sort();
FuzzerInjectionPoint(11);