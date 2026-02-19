
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-2.0,NaN,-532.1441407518644,-0.0,7.266508417524381,2.0,Infinity];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    let v5 = undefined % undefined;
FuzzerInjectionPoint(4);
    v5++;
FuzzerInjectionPoint(5);
    const v7 = v5 & 1.5682074742764541e+308;
FuzzerInjectionPoint(6);
    let v8 = v7 / v7;
FuzzerInjectionPoint(7);
    const v9 = v8--;
FuzzerInjectionPoint(8);
    const v10 = v5 - v5;
FuzzerInjectionPoint(9);
    const v11 = -v10;
FuzzerInjectionPoint(10);
    for (const v12 of v2) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    function f13(a14, a15, a16, a17) {
FuzzerInjectionPoint(13);
        return f13;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    v8.match = f13;
FuzzerInjectionPoint(16);
    const t15 = f13(v5, v7, 3, v9);
FuzzerInjectionPoint(17);
    t15(v10, v10, v11);
FuzzerInjectionPoint(18);
    return v2;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
f3();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(23);
f3();
FuzzerInjectionPoint(24);