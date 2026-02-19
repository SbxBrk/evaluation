
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-20172,9223372036854775807,1338724752,1445350602,7,1073741825,255];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return 5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0.toString = f1;
FuzzerInjectionPoint(6);
const v6 = new Uint16Array(91);
FuzzerInjectionPoint(7);
function f8(a9) {
FuzzerInjectionPoint(8);
    v6[v0] %= 9;
FuzzerInjectionPoint(9);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f8(v0);
FuzzerInjectionPoint(14);
f8();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(16);
f8(Uint16Array);
FuzzerInjectionPoint(17);