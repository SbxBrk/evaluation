
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
SharedArrayBuffer.prototype;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return f2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2.prototype;
FuzzerInjectionPoint(6);
for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(7);
    ("p" + v6).lastIndexOf(v6);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);