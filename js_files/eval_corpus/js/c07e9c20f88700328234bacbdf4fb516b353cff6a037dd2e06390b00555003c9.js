
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];
FuzzerInjectionPoint(2);
const v2 = new Int16Array(v0, v0, v0);
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    let v4 = /a\S/dvy;
FuzzerInjectionPoint(5);
    ({"length":v4,...v0} = v2);
FuzzerInjectionPoint(6);
    const t5 = {};
FuzzerInjectionPoint(7);
    t5.e = v4;
FuzzerInjectionPoint(8);
    ([4,-61572,9,1957989437,1073741824,128,-2])[v4];
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);