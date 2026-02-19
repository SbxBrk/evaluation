
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-21510,11,-27777,1790212429,-36313,-1330455497,-47956,0,4,63901];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        v0.length **= v2;
FuzzerInjectionPoint(5);
        [851.5752524228421,718.0439574329935,0.0,0.34297947339873447,-7.4208275422606,Infinity,-1000000000000.0,-4.0];
FuzzerInjectionPoint(6);
        [-Infinity,0.6879113398918,-1000.0,1000.0,2.2250738585072014e-308,1000000000000.0,2.0];
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return v0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);