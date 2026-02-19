
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000,-9223372036854775808,64262204,1073741824,-2072514375,-1073741824];
FuzzerInjectionPoint(2);
let v1 = [-2147483647,-943218929,764716554,1073741824,10000];
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    const v7 = -v0;
FuzzerInjectionPoint(5);
    +v1;
FuzzerInjectionPoint(6);
    Math.log1p(v7);
FuzzerInjectionPoint(7);
    let v10 = !v7;
FuzzerInjectionPoint(8);
    const v11 = v1--;
FuzzerInjectionPoint(9);
    v10--;
FuzzerInjectionPoint(10);
    a3--;
FuzzerInjectionPoint(11);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v11;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);