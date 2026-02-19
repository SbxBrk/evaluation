
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = [-647.0433053311212,0.8936552444160119,1000000000.0];
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(7);
        Math["p" + v8] = v8;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
v3.toString = f4;
FuzzerInjectionPoint(12);
const v11 = v3.toString();
FuzzerInjectionPoint(13);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(14);
    try { a14(f4, v11, a15); } catch (e) {}
FuzzerInjectionPoint(15);
    const v18 = Math.max;
FuzzerInjectionPoint(16);
    v18.apply(v18, f0);
FuzzerInjectionPoint(17);
    return a15;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f12(f12, f12);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(21);
f12();
FuzzerInjectionPoint(22);