
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000,-9223372036854775808,64262204,1073741824,-2072514375,-1073741824];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = -v0;
FuzzerInjectionPoint(4);
    Math.log1p(v6);
FuzzerInjectionPoint(5);
    let v8 = !v6;
FuzzerInjectionPoint(6);
    const v9 = /W/dsgi;
FuzzerInjectionPoint(7);
    function f10(a11, a12) {
FuzzerInjectionPoint(8);
        a11.charCodeAt(v9);
FuzzerInjectionPoint(9);
        return a12;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    v8--;
FuzzerInjectionPoint(12);
    const v15 = a2--;
FuzzerInjectionPoint(13);
    for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return v15;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1(v0, f1, f1);
FuzzerInjectionPoint(18);
const v18 = f1();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
f1(f1, v18, v18);
FuzzerInjectionPoint(21);