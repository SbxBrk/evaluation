
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];
FuzzerInjectionPoint(2);
const v2 = new Int16Array();
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    let v4 = /a\S/dvy;
FuzzerInjectionPoint(5);
    ({"length":v4,...v0} = v2);
FuzzerInjectionPoint(6);
    const v5 = {};
FuzzerInjectionPoint(7);
    let v6 = 256;
FuzzerInjectionPoint(8);
    v6--;
FuzzerInjectionPoint(9);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(10);
        return Math.abs(v6);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    v5.e = v4;
FuzzerInjectionPoint(13);
    return v4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);