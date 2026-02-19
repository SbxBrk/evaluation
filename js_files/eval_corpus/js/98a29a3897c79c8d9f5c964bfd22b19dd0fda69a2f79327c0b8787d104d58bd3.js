
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array();
FuzzerInjectionPoint(2);
v2.reverse();
FuzzerInjectionPoint(3);
function f5(a6) {
FuzzerInjectionPoint(4);
    return v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f7(a8, a9) {
FuzzerInjectionPoint(7);
    a9 % a9;
FuzzerInjectionPoint(8);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(9);
        const v13 = "p" + v11;
FuzzerInjectionPoint(10);
        v13[1];
FuzzerInjectionPoint(11);
        v13.trimLeft();
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return a9;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f7(255, 255);
FuzzerInjectionPoint(16);
f7(f5, 255);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(18);
f7();
FuzzerInjectionPoint(19);