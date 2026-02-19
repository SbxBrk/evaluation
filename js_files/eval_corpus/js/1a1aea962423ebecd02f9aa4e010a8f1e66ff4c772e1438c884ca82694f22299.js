
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/9m\p{Script=Greek}/mdvsgi;
FuzzerInjectionPoint(2);
/a{12z}?/dgi;
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(7);
        v7 >>> v7;
FuzzerInjectionPoint(8);
        v7 >> v7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v16 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(11);
    v16[0] = v16;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f6();
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);