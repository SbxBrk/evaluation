
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];
FuzzerInjectionPoint(2);
const v3 = new Int16Array();
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    let v5 = /a\S/dvy;
FuzzerInjectionPoint(5);
    ({"length":v5,...v1} = v3);
FuzzerInjectionPoint(6);
    const v6 = {};
FuzzerInjectionPoint(7);
    v6.e = v5;
FuzzerInjectionPoint(8);
    v5.e = "search";
FuzzerInjectionPoint(9);
    return v6 ** v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);